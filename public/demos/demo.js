(function () {
  'use strict';
  const kind = document.body.dataset.demo;
  const link = document.getElementById('project-link');
  const lang = new URLSearchParams(location.search).get('lang');
  const locale = ['en','es','de'].includes(lang) ? lang : '';
  const doc = document.getElementById('demo-note');
  const text = {
    en: ['Back to project','Sample data',
      'Send the sample question, then refresh this tab to see the conversation return.',
      'Search for “manifest”, open an article and follow a related link. Go back to see your search again.',
      'Try “Test missing file”, then “Load export”. Replay the batch and check that the totals stay the same.'],
    es: ['Volver al proyecto','Datos de prueba',
      'Envía la pregunta de ejemplo y actualiza la pestaña para retomar la conversación.',
      'Busca “manifest”, abre un artículo y sigue un enlace relacionado. Regresa para ver tu búsqueda.',
      'Prueba “Test missing file” y luego “Load export”. Vuelve a cargar el lote y comprueba que los totales se mantengan.'],
    de: ['Zurück zum Projekt','Beispieldaten',
      'Sende die Beispielfrage und lade den Tab neu. Der Chatverlauf bleibt erhalten.',
      'Suche nach „manifest“, öffne einen Artikel und folge einem verwandten Link. Gehe zurück zu deiner Suche.',
      'Klicke auf „Test missing file“, dann auf „Load export“. Lade die Daten erneut und prüfe, ob die Summen gleich bleiben.']
  }[locale || 'en'];
  doc.lang = link.lang = locale === 'es' ? 'es-PE' : locale || 'en';
  link.querySelector('.return').textContent = text[0];
  doc.querySelector('strong').textContent = text[1];
  doc.querySelector('span').textContent = text[{chat:2,knowledge:3,'data-sync':4}[kind]];
  const slug = link.getAttribute('href').split('/').pop();
  if (location.protocol === 'file:') {
    link.href = '../preview/' + (locale && locale !== 'en' ? locale+'-' : '') + 'projects-'+slug+'.html';
  } else if (locale) link.href = '/' + locale + '/projects/' + slug;
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || theme === 'light') document.body.dataset.theme = theme;
  } catch (_) {}
})();

(function (scope) {
  'use strict';
  const definitions = ['accounts','visitors','pages','features','guides'];
  const columns = {
    accounts:['id','name','plan'], visitors:['id','accountId','name'],
    pages:['id','name'], features:['id','name','pageId'], guides:['id','name'],
    events:['id','date','visitorId','pageId','action'],
    matches:['id','date','featureId','eventId'],
    responses:['id','date','guideId','visitorId','score']
  };
  function empty(app) {
    const state = {checkpoint:0, history:[], tables:Object.fromEntries(Object.keys(columns).map(k=>[k,[]]))};
    if (app!==undefined) {
      requireThat(typeof app==='string' && app.trim(),'Invalid application');
      state.app=app;
    }
    return state;
  }
  function requireThat(condition,message) { if (!condition) throw new Error(message); }
  const name = part => [part.table,part.date,part.featureId].filter(Boolean).join(' / ');
  function checkPart(p) {
    requireThat(p && Object.hasOwnProperty.call(columns,p.table),'Unknown table');
    requireThat(Array.isArray(p.files),'Missing file list for ' + p.table);
    if (definitions.includes(p.table)) {
      requireThat(!p.date && !p.featureId,'Definition snapshots must be complete');
    } else {
      requireThat(/^\d{4}-\d\d-\d\d$/.test(p.date) && Number.isFinite(Date.parse(p.date)) &&
        new Date(p.date).toISOString().slice(0,10)===p.date,'Invalid period');
      requireThat(p.table==='matches' ? typeof p.featureId==='string' && !!p.featureId : !p.featureId,'Invalid feature partition');
    }
    requireThat(p.files.every(x=>typeof x==='string' && !!x),'Missing object name');
  }
  function plan(manifest, checkpoint) {
    requireThat(manifest && typeof manifest.app==='string' && manifest.app.length &&
      Number.isSafeInteger(manifest.counter) && manifest.counter>0,'Invalid export');
    if (manifest.counter<=checkpoint) return [];
    requireThat(manifest.counter===checkpoint+1,'Expected export ' + (checkpoint+1));
    requireThat(Array.isArray(manifest.parts) && manifest.parts.length,'Missing bill of materials');
    const seen = new Set(), files = new Set();
    for (const p of manifest.parts) {
      checkPart(p);
      requireThat(!seen.has(name(p)),'Repeated partition');
      seen.add(name(p));
      for (const f of p.files) {
        requireThat(!files.has(f),'Repeated object ' + f);
        files.add(f);
      }
    }
    return manifest.parts;
  }
  function validate(tables) {
    const indexes = {};
    for (const [table,fields] of Object.entries(columns)) {
      const seen = indexes[table] = new Map();
      for (const row of tables[table]) {
        for (const field of fields) {
          const v = row[field];
          requireThat(field==='score' ? Number.isInteger(v) && v>=0 && v<=10 :
            typeof v==='string' && v.length>0, 'Invalid ' + table + '.' + field);
        }
        requireThat(!seen.has(row.id),'Duplicate ' + table + ' ID ' + row.id);
        seen.set(row.id,row);
      }
    }
    const ref = (table,id) => {
      requireThat(indexes[table].has(id),'Unknown ' + table + ' reference ' + id);
      return indexes[table].get(id);
    };
    tables.visitors.forEach(r=>ref('accounts',r.accountId));
    tables.features.forEach(r=>ref('pages',r.pageId));
    tables.events.forEach(r=>{ref('visitors',r.visitorId); ref('pages',r.pageId);});
    tables.matches.forEach(r=>{
      ref('features',r.featureId);
      requireThat(ref('events',r.eventId).date===r.date,'Match date differs from event');
    });
    tables.responses.forEach(r=>{ref('guides',r.guideId); ref('visitors',r.visitorId);});
    return indexes;
  }
  async function stage(previous, manifest, readFile, progress = () => {}) {
    requireThat(!previous.app || previous.app===manifest?.app,'Wrong application');
    const parts = plan(manifest,previous.checkpoint);
    if (!parts.length) return previous;
    const tables = {...previous.tables};
    const changes = [];
    for (const part of parts) {
      const incoming = [];
      for (const file of part.files) {
        progress({phase:'read', file});
        const rows = await readFile(file);
        requireThat(Array.isArray(rows),'Unreadable object ' + file);
        for (const row of rows) {
          requireThat(row && (!part.date || row.date===part.date) &&
            (!part.featureId || row.featureId===part.featureId),'Wrong partition in ' + file);
          incoming.push(Object.fromEntries(columns[part.table].map(field=>[field,row[field]])));
        }
      }
      const old = tables[part.table];
      const kept = old.filter(row=> (part.date && row.date!==part.date) ||
        (part.featureId && row.featureId!==part.featureId));
      tables[part.table] = kept.concat(incoming);
      changes.push({scope:name(part),removed:old.length-kept.length,written:incoming.length});
    }
    progress({phase:'validate'});
    validate(tables);
    const entry = {counter:manifest.counter, label:manifest.label, changes};
    return {app:manifest.app,checkpoint:manifest.counter,tables,history:previous.history.concat(entry)};
  }
  function report(state, accountId = '', period = '') {
    const t = state.tables, by = validate(t);
    const active = new Set();
    const accepts = row => (!period || row.date===period) &&
      (!accountId || by.visitors.get(row.visitorId).accountId===accountId);
    const events = t.events.filter(accepts);
    const grouped = {};
    for (const e of events) {
      active.add(e.visitorId);
      grouped[e.date] = (grouped[e.date] || 0) + 1;
    }
    const responses = t.responses.filter(accepts);
    const points = responses.reduce((n,r)=>n+(r.score>=9?1:r.score<=6?-1:0),0);
    const matches = t.matches.filter(m=>accepts(by.events.get(m.eventId)));
    return {
      events:events.length, visitors:active.size, daily:grouped, responses:responses.length,
      nps:responses.length ? Math.round(100*points/responses.length) : null,
      features:t.features.map(f=>{
        const rows = matches.filter(m=>m.featureId===f.id);
        return {name:f.name,page:by.pages.get(f.pageId).name,clicks:rows.length,
          visitors:new Set(rows.map(m=>by.events.get(m.eventId).visitorId)).size};
      })
    };
  }
  function csv(table, rows) {
    const cell = value => {
      const s = String(value);
      const safe = typeof value==='string' && /^[\s]*[=+@-]/.test(s) ? "'"+s : s;
      return '"'+safe.replace(/"/g,'""')+'"';
    };
    return [columns[table].join(','),...rows.map(r=>columns[table].map(k=>cell(r[k])).join(','))].join('\r\n');
  }
  const api = {empty, columns, definitions, plan, stage, report, validate, csv, name};
  if (typeof module!=='undefined') module.exports = api;
  else scope.SyncEngine = api;
})(globalThis);

(function(scope) {
  'use strict';
  function makeSource(app='atlas') {
    const objects = new Map();
    const catalog = [];
    const accounts = [{id:'a1',name:'Juniper',plan:'Pro'},{id:'a2',name:'Orbit',plan:'Core'}];
    const visitors = ['Maya','Leo','Dev','Inez','Ren','Omar'].map((name,i)=>({
      id:'v'+(i+1),name,accountId:i<3?'a1':'a2'
    }));
    const pages = [{id:'p1',name:'Reports'},{id:'p2',name:'Invoices'}];
    const features = [{id:'print',name:'Print',pageId:'p1'},{id:'save',name:'Save',pageId:'p1'}];
    const guides = [{id:'g1',name:'Quarterly recommendation survey'}];
    const dates = [21,22,23,24,25,26,27,28,29,30].map(d=>'2026-12-'+d);
    const totals = [58,86,72,112,53,39,60,91,100,84];
    function addExport(label, build) {
      const entry = {app,label,counter:catalog.length+1,parts:[]};
      function put(table,rows,date,featureId) {
        const part = {table,files:[]};
        if (date) part.date = date;
        if (featureId) part.featureId = featureId;
        for (let i=0;i<rows.length;i+=60) {
          const path = [app,entry.counter,table,date,featureId].filter(Boolean).join('/')+'/'+part.files.length+'.json';
          objects.set(path,rows.slice(i,i+60));
          part.files.push(path);
        }
        entry.parts.push(part);
      }
      build(put);
      catalog.push(entry);
    }
    function makeDay(put, i, total=totals[i]) {
      const date = dates[i];
      const events = Array.from({length:total},(_,j)=>({
        id:date+'-'+(j+1),date,visitorId:visitors[(j+i)%6].id,
        pageId:j<19 || j%3 ? 'p1' : 'p2',
        action:j<12?'print':j<19?'save':j%2?'view':'scroll'
      }));
      put('events',events,date);
      for (const {id} of features) {
        put('matches',events.filter(e=>e.action===id).map(e=>({
          id:id+'-'+e.id, date,featureId:id,eventId:e.id
        })),date,id);
      }
      const scores = [[9,10,8],[7,5,9],[9,9,10],[8,9,6]];
      put('responses',scores[i%4].map((score,k)=>({
        id:'poll-'+date+'-'+k, date, score,guideId:'g1',visitorId:visitors[(i+k)%6].id
      })),date);
    }
    addExport('Historical backfill',put=>{
      for (const [key,rows] of Object.entries({accounts,visitors,pages,features,guides})) put(key,rows);
      for (let i=0;i<8;i++) makeDay(put,i);
    });
    addExport('Daily delivery',put=>makeDay(put,8));
    addExport('Late events & next day',put=>{ makeDay(put,8,103); makeDay(put,9); });
    addExport('Feature rule correction',put=>{
      put('features',[{...features[0],pageId:'p2'},features[1]]);
      put('matches',[],dates[8],'print');
    });
    return {app, catalog, objects, read:async key=>objects.get(key)};
  }
  if (typeof module!=='undefined') module.exports = {makeSource};
  else scope.makeSource = makeSource;
})(globalThis);

(function(scope) {
  'use strict';
  function normalize(path) {
    return new URL(path,'https://example.invalid/').pathname.replace(/\/+$/,'') || '/';
  }
  function tokens(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  }
  function localKnowledge(articles, routes) {
    const byId = new Map(articles.map(a=>[a.id,a]));
    if (byId.size!==articles.length) throw Error('Duplicate article');
    function suggested(context) {
      const path = normalize(context.path);
      const parent = Object.keys(routes).filter(k=>path.startsWith(k+'/')).sort((a,b)=>b.length-a.length)[0];
      return routes[path] || routes[parent] || routes['*'] || [];
    }
    return {
      async list(context, {query='', all=false} = {}) {
        const terms = tokens(query);
        const ids = suggested(context);
        if (!query.trim() && !all) return ids.map(id=>byId.get(id)).filter(Boolean);
        if (!terms.length && query.trim()) return [];
        return articles.map(article=>{
          const title = tokens(article.title).join(' ');
          const rest = tokens([article.topic,article.keywords,...article.steps].join(' ')).join(' ');
          const values = terms.map(w=>title.includes(w)?4:rest.includes(w)?1:0);
          return {article,rank:values.every(Boolean) ? values.reduce((s,n)=>s+n,0)+(ids.includes(article.id)?1:0) : -1};
        }).filter(r=>r.rank>=0).sort((a,b)=>b.rank-a.rank).map(r=>r.article);
      },
      async get(id) {
        const item = byId.get(id);
        if (!item) throw Error('Article unavailable');
        return {...item,related:(item.related||[]).map(k=>byId.get(k)).filter(Boolean)};
      }
    };
  }
  function singleFlight(fn) {
    let active;
    return function(...args) {
      if (!active) active = Promise.resolve().then(()=>fn(...args)).finally(()=>{active=null;});
      return active;
    };
  }
  function readyOnce(fn, timeout=6000) {
    let ready, done=false;
    return singleFlight(async ()=>{
      if (done) return ready;
      let timer;
      try {
        const deadline = new Promise((resolve,reject)=>{
          timer = setTimeout(()=>reject(Error('Provider timed out')),timeout);
        });
        ready = await Promise.race([Promise.resolve().then(fn), deadline]);
        done=true;
        return ready;
      } finally { clearTimeout(timer); }
    });
  }
  function localChat({storage, key='service-kit-chat', failFirst=false, reply}={}) {
    let current = null;
    let persist = !!storage, savedThread = false;
    function clearSaved() {
      if (!savedThread) return;
      storage.removeItem(key);
      savedThread = false;
    }
    function write() {
      if (!storage) return;
      try {
        storage.setItem(key,JSON.stringify(current));
        savedThread = true;
        persist = true;
      } catch (_) {
        persist = false;
      }
    }
    function read() {
      if (!persist) return;
      try {
        const saved = storage.getItem(key);
        if (saved == null) return;
        const data = JSON.parse(saved);
        if (data && typeof data.id==='string' && Array.isArray(data.messages) &&
          data.context && typeof data.context.page==='string' && data.messages.every(m=>m && typeof m.text==='string') && typeof data.name==='string') {
          current = data;
          savedThread = true;
        }
      } catch (_) {
        storage = null;
        persist = false;
      }
    }
    const ready = readyOnce(async ()=>{
      if (failFirst) { failFirst=false; throw Error('Provider unavailable'); }
      read();
      return true;
    });
    function append(text) {
      const answer = reply ? reply(text,current.context) : 'Thanks. Your question is in the local demo thread.';
      current.messages.push({mine:true,text},{mine:false,text:answer});
      write();
      return current;
    }
    const start = singleFlight(async ({name,question,context})=>{
      await ready();
      if (current) return current;
      if (!name.trim() || !question.trim()) throw Error('Name and question required');
      current = {id:'C-'+Date.now().toString(36).toUpperCase(),name:name.trim(),context:{...context},messages:[]};
      return append(question.trim());
    });
    return {
      ready, start,
      async restore() { await ready(); return current; },
      async send(id,text) {
        if (!current || current.id!==id || !text.trim()) throw Error('Inactive chat or blank message');
        return append(text.trim());
      },
      async end(id) {
        if (!current || current.id!==id) return;
        clearSaved();
        current=null;
      },
      get persistent() { return persist; }
    };
  }
  function observeWidget(container, widget, onDismiss) {
    const watcher = new MutationObserver(()=>{
      if (!container.contains(widget) || widget.hidden) {
        watcher.disconnect();
        onDismiss(container.contains(widget)?'minimize':'close');
      }
    });
    watcher.observe(container,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
    return ()=>watcher.disconnect();
  }
  const api = {localKnowledge,localChat,normalize,singleFlight,readyOnce,observeWidget};
  if(typeof module!=='undefined') module.exports=api;
  else scope.CenterAdapters=api;
})(globalThis);

(function(scope) {
  'use strict';
  const {observeWidget,singleFlight} = scope.CenterAdapters;
  const paths = {
    chat:'M5 4h14a2 2 0 012 2v10a2 2 0 01-2 2h-9l-6 3 1-3a2 2 0 01-2-2V6a2 2 0 012-2M8 9h8M8 13h5',
    book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    next:'M9 6l6 6-6 6', back:'M15 6l-6 6 6 6', close:'M6 6l12 12M6 18 18 6',
    search:'M16 16l5 5M18 10a8 8 0 11-16 0 8 8 0 1116 0',
    page:'M6 3h8l5 5v13H5V3h1M14 3v6h5M9 13h6m-6 4h5',
    up:'M12 20V4m-7 7 7-7 7 7', minus:'M5 12h14', zoom:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'
  };
  const esc = value=>String(value==null?'':value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = k=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
  const action = (cmd,content,style='',label='')=>`<button type="button" class="${style}" data-rc="${cmd}" ${label?'aria-label="'+label+'" title="'+label+'"':''}>${content}</button>`;
  function mountCenter(root, options) {
    const {knowledge,chat,visitor={},onNavigate,onChange=()=>{}}=options;
    if (!knowledge && !chat) throw Error('Provide chat or knowledge');
    const initial=()=>({view:'home',q:'',stack:[],scroll:0});
    let state=initial(), context={path:'/',page:'Home',...options.context};
    let open=!!options.open, ticket=0, stopped=false, thread=null, article=null, zoom=false;
    let chatRequested=false;
    let timer, unwatch=()=>{}, draft='', question=options.exampleQuestion||'', chatName=visitor.name||'';
    const find=selector=>root.querySelector(selector);
    root.classList.add('rc-kit');
    const closeButton=()=>action('dismiss',icon('close'),'rc-small','Close Resource Center');
    const backButton=()=>action('back',icon('back'),'rc-small','Go back');
    const top=(title,actions=closeButton(),back=true)=>`<div class="rc-top">
      ${back?backButton():''}<h2 tabindex="-1">${title}</h2>${actions}</div>`;
    function stopView(){
      clearTimeout(timer);
      unwatch();
      unwatch=()=>{};
      return ++ticket;
    }
    function frame(html,focus=false) {
      root.hidden=!open;
      root.innerHTML=html;
      onChange({open,view:state.view,active:!!thread});
      if (focus && find('h2')) find('h2').focus({preventScroll:true});
    }
    function close() {
      if(stopped)return;
      stopView();
      open=false; launch=singleFlight(connect); state=initial(); article=null; zoom=false;
      frame('');
    }
    const articleButtons=items=>items.map(a=>
      `<button class="rc-item" type="button" data-rc="article" data-id="${esc(a.id)}">
        ${icon('page')}<span>${esc(a.title)}</span>${icon('next')}</button>`).join('');
    const chatLabel=()=>thread?'Resume chat<small>Conversation in progress</small>':'Chat with support<small>Share the page you’re on</small>';
    const chatEntry=()=>chat?action('chat',icon('chat')+'<span>'+chatLabel()+'</span>'+icon('next'),'rc-entry'):'';
    function loadList(delay=0) {
      const version=stopView();
      const node=find('.rc-results');
      node.innerHTML='<p role="status">Finding articles…</p>';
      timer=setTimeout(async()=>{
        try {
          const items=await knowledge.list({...context},{query:state.q,all:state.view==='browse'});
          if (ticket!==version || stopped) return;
          const label=state.q.trim()?'Search results':state.view==='browse'?'All articles':'Suggested for '+context.page;
          node.innerHTML=`<h3>${esc(label)}</h3>`+(items.length?articleButtons(items):
            '<p>No matches. Try a different term or browse the library.</p>');
          if(state.scroll) find('.rc-body').scrollTop=state.scroll;
        } catch (_) {
          if (ticket===version) node.innerHTML='<p>Couldn’t retrieve articles.</p>'+action('retry','Try again','rc-button');
        }
      },delay);
    }
    async function readArticle(version) {
      const id=state.stack[state.stack.length-1];
      try {
        const a=await knowledge.get(id,{...context});
        if(version!==ticket || stopped) return;
        article=a;
        const diagram=a.diagram?`<button class="rc-figure" data-rc="zoom" aria-label="${zoom?'Shrink':'Expand'} diagram">
          ${icon('zoom')}${a.diagram.map(part=>'<span>'+esc(part)+'</span>').join('')}</button>`:'';
        frame(top('Knowledge base')+`<div class="rc-body ${zoom?'rc-big':''}">
          <h3>${esc(a.topic)}</h3><h4>${esc(a.title)}</h4>${diagram}
          <ol>${a.steps.map(line=>'<li>'+esc(line)+'</li>').join('')}</ol>
          ${a.path && onNavigate?action('navigate','Open '+esc(a.path)+icon('next'),'rc-button'):''}
          ${a.related && a.related.length?'<h3>Related articles</h3>'+articleButtons(a.related):''}
          ${chatEntry()}</div>`,true);
      } catch (_) {
        if(version===ticket) frame(top('Knowledge base')+'<div class="rc-body"><p>Article unavailable.</p>'+action('retry','Retry','rc-button')+'</div>',true);
      }
    }
    function view(focus=true){
      const version=stopView();
      if(stopped) return;
      open=true;
      if(state.view==='chat' && thread) return renderChat(focus);
      if(state.view==='form') {
        frame(top('Contact support')+`<div class="rc-body">
          <form data-action="start">
            <h3>Shared with support</h3>
            <p class="rc-context">${esc(context.page)}${article?' / '+esc(article.title):''}${visitor.account?' · '+esc(visitor.account):''}</p>
            <label>Your name<input name="name" required maxlength="64" value="${esc(chatName)}"></label>
            <label>What can we help with?<textarea name="question" rows="4" maxlength="500" required placeholder="Ask a question…">${esc(question)}</textarea></label>
            <button class="rc-button" type="submit">Start chat ${icon('next')}</button>
            <p class="rc-status" role="status"></p>
            <small>${esc(options.notice||'')}</small>
          </form></div>`,focus);
        return;
      }
      if (state.view==='article') {
        frame(top('Knowledge base')+'<div class="rc-body" role="status">Opening article…</div>',focus);
        return readArticle(version);
      }
      const home=state.view==='home';
      article=null;
      frame(top(home?'Resource Center':'Knowledge base',closeButton(),!home)+`<div class="rc-body">
        ${home?'<h4>Hi'+(visitor.name?', '+esc(visitor.name):'')+'.</h4><p>How can we help?</p>':''}
        ${knowledge?`<label class="rc-search">${icon('search')}<input type="search" aria-label="Search articles" placeholder="Search articles" value="${esc(state.q)}"></label>`:''}
        ${home && knowledge?action('browse',icon('book')+'<span>Knowledge base<small>Browse all articles</small></span>'+icon('next'),'rc-entry'):''}
        ${home?chatEntry():''}
        ${knowledge?'<div class="rc-results" aria-live="polite"></div>':''}
        ${!home?chatEntry():''}</div>`,focus);
      if(knowledge) loadList();
    }
    const connect=async (start=false)=>{
      if(stopped || !chat) return;
      chatRequested=true;
      const version=stopView();
      open=true;
      frame(top('Support')+'<div class="rc-body" role="status">Connecting…</div>',true);
      try {
        await chat.ready();
        if(version!==ticket) return;
        let active=await chat.restore();
        if(version!==ticket) return;
        if(!active && start) {
          const metadata={page:context.page,path:scope.CenterAdapters.normalize(context.path),article:article?.title||'',account:visitor.account||''};
          active=await chat.start({name:chatName.trim(),question:question.trim(),context:metadata});
        }
        if(version!==ticket) return;
        thread=active;
        if(active) question='';
        state.view=thread?'chat':'form';
        view();
      }catch(_){
        if(version!==ticket) return;
        state.view='error';
        frame(top('Support')+'<div class="rc-body"><p>Support couldn’t connect. Your draft is safe.</p>'+action('chat','Try again','rc-button')+'</div>',true);
      }
    };
    let launch=singleFlight(connect);
    function renderChat(focus){
      frame(`<div class="rc-widget">${top(esc(options.chatTitle||'Support chat'),
        action('minimize',icon('minus'),'rc-small','Minimize chat')+
        action('end',icon('close'),'rc-small','End chat'),false)}
        <div class="rc-context">${esc(thread.name)} · ${esc(thread.context.page)}${thread.context.article?' / '+esc(thread.context.article):''}</div>
        <div class="rc-feed" role="log" aria-label="Conversation"></div>
        <form data-action="send"><small>${esc(options.notice||'')}</small>
          <div class="rc-send"><input name="message" required maxlength="500" placeholder="Write a message" aria-label="Message" value="${esc(draft)}">
          <button class="rc-button" aria-label="Send message">${icon('up')}</button></div>
          <span class="rc-status" role="status"></span></form></div>`,focus);
      paintMessages();
      unwatch=observeWidget(root,find('.rc-widget'),kind=>{
        if(kind==='close') {thread=null; draft='';}
        state=initial(); article=null; zoom=false;
        view();
      });
    }
    function paintMessages(){
      const feed=find('.rc-feed');
      find('.rc-status').textContent=chat.persistent===false
        ?'Recent messages are unsaved. Refreshing may lose them.':'';
      for(const msg of thread.messages.slice(feed.childElementCount)){
        const p=document.createElement('p');
        if (msg.mine) p.className='rc-own';
        const from=document.createElement('small');
        from.textContent=msg.mine?'You':'Support';
        p.append(from,document.createTextNode(msg.text));
        feed.append(p);
      }
      feed.scrollTop=feed.scrollHeight;
    }
    function back(){
      if (zoom && state.view==='article') {zoom=false;return view();}
      if(state.view==='chat'){find('.rc-widget').hidden=true;return;}
      if(state.view==='article') state.stack.pop();
      if(state.stack.length) state.view='article';
      else if(state.view==='browse') state=initial();
      else if(state.view==='home') return close();
      else state.view=state.origin||'home';
      view();
    }
    async function click(event) {
      const b=event.target.closest('[data-rc]');
      if(!b || !root.contains(b)) return;
      const cmd=b.dataset.rc;
      switch(cmd){
        case 'dismiss': return close();
        case 'back': return back();
        case 'retry': return view();
        case 'browse': state=initial();state.view='browse';return view();
        case 'article':
          if(!state.stack.length) { state.origin=state.view; state.scroll=find('.rc-body').scrollTop; }
          zoom=false; state.stack.push(b.dataset.id); state.view='article'; return view();
        case 'navigate': {
          const dest=article.path;
          state=initial();article=null;zoom=false;
          onNavigate(dest); if(open) view();return;
        }
        case 'zoom': zoom=!zoom;return view();
        case 'chat':
          zoom=false;
          if(['home','browse'].includes(state.view)) state.origin=state.view;
          return launch();
        case 'minimize':find('.rc-widget').hidden=true;return;
        case 'end': {
          const widget=find('.rc-widget');
          const version=ticket;
          b.disabled=true;
          try{
            await chat.end(thread.id);
            if(version===ticket) widget.remove();
          }catch(_){
            if(version===ticket){find('.rc-status').textContent='Couldn’t end the chat. Try again.'; b.disabled=false;}
          }
        }
      }
    }
    function input(e) {
      if(e.target.type==='search'){
        state.q=e.target.value;state.scroll=0;loadList(130);
      } else if(e.target.name==='message') draft=e.target.value;
      else if(e.target.name==='name') chatName=e.target.value;
      else if(e.target.name==='question') question=e.target.value;
    }
    async function submit(event){
      event.preventDefault();
      const form=event.target;
      const error=find('.rc-status');
      if(form.dataset.action==='start'){
        chatName=form.elements.name.value;question=form.elements.question.value;
        if(!chatName.trim() || !question.trim()){error.textContent='Please enter a name and question.';return;}
        return launch(true);
      }
      const version=ticket;
      const field=form.elements.message;
      if(field.disabled || !field.value.trim()) return;
      field.disabled=true;
      try{
        const updated=await chat.send(thread.id,field.value);
        if(version!==ticket) return;
        thread=updated;draft='';field.value='';paintMessages();
      }catch(_){ if(version===ticket) error.textContent='Message unsent. Please retry.'; }
      finally{ field.disabled=false;if(version===ticket) field.focus(); }
    }
    function keys(e){if(e.key==='Escape'){ e.preventDefault();back(); }}
    const handlers={click,input,submit,keydown:keys};
    for(const [key,fn] of Object.entries(handlers)) root.addEventListener(key,fn);
    if(open) view(false);else root.hidden=true;
    const initialTicket=ticket;
    if(chat) Promise.resolve().then(()=>chat.ready()).then(async()=>{
      if(stopped || chatRequested) return;
      const session=await chat.restore();
      if(!session || stopped || chatRequested) return;
      thread=session;
      if(open && initialTicket===ticket && state.view==='home') {
        state.view='chat';view(false);return;
      }
      const label=find('.rc-entry[data-rc="chat"] > span');
      if(label) label.innerHTML=chatLabel();
      onChange({open,view:state.view,active:true});
    }).catch(()=>{}); // A transient failure shouldn't block access to articles.
    return {
      open(){if(!stopped)view();},
      close,
      openChat:()=>chat && launch(),
      openKnowledge(){
        if(stopped || !knowledge)return;
        state=initial();state.view='browse';view(false);
      },
      setContext(next){
        if(stopped)return;
        context={...context,...next};
        if(open && ['home','browse'].includes(state.view)) {state.scroll=0;view(false);}
        else if(open && state.view==='form') view(false);
      },
      destroy(){
        if(stopped) return;
        stopped=true; stopView();
        for(const [key,fn] of Object.entries(handlers)) root.removeEventListener(key,fn);
        root.textContent=''; root.classList.remove('rc-kit');root.hidden=false;
      }
    };
  }
  scope.mountCenter=mountCenter;
})(globalThis);

window.helpContent = {
  visitor: {name:'Maya',account:'Juniper'},
  routes: {
    '/overview':['setup','flow','survey'],
    '/exports':['flow','late','retry'],
    '/warehouse':['schema','retag','late'],
    '/reports':['adoption','survey','retag'],
    '*':['setup','flow','schema']
  },
  articles: [
    {id:'setup',topic:'Getting started',title:'Connect your first data source',
     keywords:'setup app bucket credentials historical backfill',
     steps:['Choose the application and decide which business question to answer. The sample asks which accounts use Print and Save.',
       'Open Exports. Select Historical backfill to inspect the first delivery. This workspace uses a local object store with synthetic records.',
       'Load the export. In Warehouse, check that Accounts and Visitors are present before comparing feature use in Reports.'],
     related:['flow','adoption'],path:'exports'},
    {id:'flow',topic:'Delivery',title:'From export to report',
     keywords:'manifest data sync counter pipeline',
     steps:['The manifest lists deliveries in order. Each delivery names the files for the tables and days it covers.',
       'The loader reads all the parts, checks row types and joins, then saves the new tables and the export number together.',
       'Reports read only committed rows. Open a table to see the records behind the totals.'],
     diagram:['Manifest','Files','Tables','Report'],related:['schema','retry'],path:'warehouse'},
    {id:'survey',topic:'Reporting',title:'How the NPS score is calculated',
     keywords:'poll responses visitor survey promoters detractors',
     steps:['Open Reports and choose an account or day. Each response in this sample has a visitor, a guide and a score from zero to ten.',
       'Ratings of 9 or 10 count as promoters. Ratings from 0 through 6 count as detractors. Ratings of 7 or 8 still count toward the number of responses.',
       'Subtract the percentage of detractors from the percentage of promoters. An empty result has no score.'],
     related:['adoption','schema'],path:'reports'},
    {id:'retry',topic:'Troubleshooting',title:'Retry an interrupted delivery',
     keywords:'failed file job rollback checkpoint error',
     steps:['In Exports, select the next delivery and choose Test missing file. The local reader will fail on one object.',
       'Inspect the run history. Confirm that the last successful export and stored totals stayed the same.',
       'Choose Load export again. The complete batch replaces the affected data. A replay of a committed number is skipped.'],
     related:['late','flow'],path:'exports'},
    {id:'late',topic:'Delivery',title:'Why a past day can change',
     keywords:'late arrival timestamps old events duplicates replace',
     steps:['Events are grouped by the day they occurred. They can arrive after that day has already been loaded.',
       'In the third delivery, Tuesday has 103 records across two files. Together they replace the first 100.',
       'In Reports, select December 29 and all accounts. Expect 103 events. Adding both deliveries would incorrectly give 203.'],
     related:['retry','retag'],path:'reports'},
    {id:'schema',topic:'Warehouse',title:'Join visitors to accounts',
     keywords:'table keys database relationships metadata',
     steps:['Each event has a visitor ID. Find that ID in Visitors to get the account ID.',
       'Join the account ID to Accounts for the account name and plan. A visitor can appear in many events.',
       'For feature usage, start with Matches and join its event ID to Events. Count unique visitor IDs to measure reach.'],
     diagram:['Match','Event','Visitor','Account'],related:['adoption','flow'],path:'warehouse'},
    {id:'retag',topic:'Warehouse',title:'When a tag stops matching',
     keywords:'print save feature rule empty correction',
     steps:['Changing a name affects a label. Changing the page rule can change which clicks match.',
       'The fourth delivery limits Print to Invoices. For December 29 it explicitly lists Print with no matching files.',
       'Remove the previous matches for Print on that day. Leave Save alone because there is no Save entry. The other dates retain their last delivered matches.'],
     related:['late','schema'],path:'warehouse'},
    {id:'adoption',topic:'Reporting',title:'Compare feature adoption',
     keywords:'reach active users visitors reporting usage clicks',
     steps:['Open Reports. Choose a day and an account to narrow the population.',
       'Compare feature clicks with the number of people who clicked. A single person can click several times.',
       'Change the account filter to compare the same period and feature across customers.'],
     related:['survey','schema'],path:'reports'}
  ],
  reply(text,context) {
    const q=text.toLowerCase();
    if (/fail|error|retry|missing/.test(q)) return 'Open Exports and check the last successful number. Retry that next batch once all its files are available.';
    if (/score|nps|survey/.test(q)) return 'Reports shows NPS and the response count. Clear the account filter to see the full sample.';
    if (/print|tag|save/.test(q)) return 'Check Matches for the selected date. The correction clears only Print on December 29.';
    if (/late|count|click|duplicate/.test(q)) return 'Compare the dates in the manifest. A corrected day replaces the previous rows for the same scope.';
    return 'I received your question from '+context.page+(context.article?' while you were reading “'+context.article+'”':'')+'. Try asking about a failed export, late clicks or NPS.';
  }
};

(async function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const text = x => String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const engine = window.SyncEngine;
  const source = makeSource();
  const screens = {overview:'Overview',exports:'Exports',warehouse:'Warehouse',reports:'Reports'};
  const demo = document.body.dataset.demo;
  const landing = demo==='data-sync'?'exports':'overview';
  const key = () => Object.keys(screens).includes(location.hash.slice(1)) ? location.hash.slice(1) : landing;
  const context = () => ({page:screens[key()],path:'/'+key()});
  const cap = s => s[0].toUpperCase()+s.slice(1);
  const main = $('main');
  const catalog = source.catalog;
  const small = matchMedia('(max-width: 840px)');
  let data=engine.empty(source.app), pinned=0, table='events', offset=0, account='', day='', busy=false;
  let message='', runs=[];
  const size=7;
  const contextFor = n => [
    'Bring in the first eight days and the reference tables.',
    'Load the next day of activity, feature matches and survey results.',
    'Replace Tuesday with all 103 events and bring in Wednesday.',
    'The Print rule changed. Clear Tuesday’s old matches and leave Save intact.'
  ][n] || '';
  const button=(id,label,cls='')=>`<button id="${id}" class="${cls}" ${busy?'disabled':''}>${label}</button>`;
  const field=(id,label,values,chosen)=>`<label>${label}<select id="${id}">${values.map(([v,l])=>
    `<option value="${text(v)}" ${String(v)===String(chosen)?'selected':''}>${text(l)}</option>`).join('')}</select></label>`;
  function grid(heads,rows){
    return `<div class="scroller" role="region" tabindex="0" aria-label="Scrollable records"><table><thead><tr>${heads.map(h=>'<th scope="col">'+text(h)+'</th>').join('')}</tr></thead><tbody>${
      rows.map(row=>'<tr>'+row.map(v=>'<td>'+text(v)+'</td>').join('')+'</tr>').join('')
    }</tbody></table></div>`;
  }
  function stats(items){
    return '<div class="stats">'+items.map(([title,value])=>`<div><small>${title}</small><b>${value}</b></div>`).join('')+'</div>';
  }
  const report = () => engine.report(data,account,day);
  function overview(){
    const n=data.checkpoint;
    return `<h1>Data Sync</h1>
      <p class="lead">Follow product activity from a file delivery to an account report. Open Help on any page to see how the support widget adapts.</p>
      <section class="sheet"><div class="row"><h2>Atlas workspace</h2><span class="tag">${n} of ${catalog.length} loaded</span></div>
        ${stats([['Events',data.tables.events.length],['Visitors',data.tables.visitors.length],['Tables',Object.keys(data.tables).length]])}
        <div class="track">${catalog.map((m,i)=>`<button data-pick="${i}" class="${i<n?'done':i===n?'next':''}">
          <span>${i<n?'✓':i+1}</span><b>${text(m.label)}</b><small>${i<n?'Loaded':i===n?'Next':'Waiting'}</small></button>`).join('')}</div>
        <div class="row bottom">${n<catalog.length?button('next','Inspect next export →','primary'):'<a class="primary" href="#reports">View report →</a>'}
          <a href="#warehouse">Explore records</a></div></section>
      <p class="note">The first delivery is preloaded. Reset data starts the sample from an empty warehouse.</p>
      <button id="reset-mobile">Reset data</button>`;
  }
  function exportsPage(){
    const m=catalog[pinned];
    const files=m.parts.flatMap(p=>p.files);
    const changes=data.history.find(x=>x.counter===m.counter);
    return `<h1>Exports</h1><p class="lead">Inspect a delivery, test a failure or replay a completed batch.</p>
    <section class="sheet">
      ${field('batch','Delivery',catalog.map((e,i)=>[i,e.counter+' · '+e.label]),pinned)}
      <p>${contextFor(pinned)}</p>
      ${stats([['Checkpoint',data.checkpoint],['Scopes',m.parts.length],['Files',files.length]])}
      <div class="buttons">${button('load',m.counter<=data.checkpoint?'Replay export':'Load export','primary')}
      ${m.counter===data.checkpoint+1?button('fail','Test missing file'):''}
      ${m.counter<=data.checkpoint && data.checkpoint<catalog.length?button('next','Next delivery →'):''}</div>
      <p id="notice" role="status">${text(message || (m.counter>data.checkpoint+1?'Load export '+(data.checkpoint+1)+' first.':'Select a delivery to see its files.'))}</p>
      <details><summary>Bill of materials</summary>
      ${grid(['Table or partition','Files','Action'],m.parts.map(p=>[engine.name(p),p.files.length,p.files.length?'Replace':'Clear']))}
      ${button('manifest','Download manifest')}</details>
      ${changes?'<details><summary>Rows replaced</summary>'+grid(['Scope','Removed','Written'],changes.changes.map(c=>[c.scope,c.removed,c.written]))+'</details>':''}
      <details><summary>Run history (${runs.length})</summary><ol>${runs.slice().reverse().map(s=>'<li>'+text(s)+'</li>').join('')}</ol></details>
      </section>`;
  }
  function warehouse(){
    const records=data.tables[table], cols=engine.columns[table];
    return `<h1>Warehouse</h1><p class="lead">Inspect the committed records and the IDs that connect them.</p>
      <section class="sheet">
      ${field('table','Table',Object.keys(data.tables).map(t=>[t,cap(t)+' · '+data.tables[t].length]),table)}
      ${records.length?grid(cols,records.slice(offset,offset+size).map(r=>cols.map(k=>r[k]))):'<p>Load an export to see records here.</p>'}
      <div class="row bottom"><div class="buttons"><button id="prev" ${offset?'':'disabled'}>Previous</button>
        <button id="more" ${offset+size<records.length?'':'disabled'}>Next</button></div>
      ${button('csv','Save CSV','primary')}</div>
      <p class="note">${records.length?(offset+1)+'–'+Math.min(offset+size,records.length)+' of '+records.length+' rows · ':''}${engine.definitions.includes(table)?'Full snapshot':'Replaced by date'+(table==='matches'?' and feature':'')}</p></section>`;
  }
  function reports(){
    const result=report();
    const days=[...new Set(data.tables.events.map(e=>e.date))].sort();
    return `<h1>Reports</h1><p class="lead">Which features did each account use, and how many visitors used them?</p>
    <section class="sheet">
    <div class="filters">${field('account','Account',[['','All accounts'],...data.tables.accounts.map(a=>[a.id,a.name])],account)}
      ${field('day','Date',[['','All days'],...days.map(d=>[d,d])],day)}</div>
    ${stats([['Events',result.events],['Visitors',result.visitors],['NPS',result.nps===null?'—':result.nps]])}
    ${result.features.length?grid(['Feature','Clicks','Visitors'],result.features.map(f=>[f.name,f.clicks,f.visitors])):'<p>Load an export first.</p>'}
    <p class="note">NPS uses ${result.responses} survey responses. Feature totals use the most recent matches delivered for each day.</p>
    <details><summary>How the report is built</summary><p>Events link to visitors, then to accounts. Each match references an event. Count each visitor once for reach and each match once for clicks.</p>
      <p>For NPS, subtract the share of ratings from 0–6 from the share of ratings from 9–10, then multiply by 100.</p></details></section>`;
  }
  function draw(){
    const focused=document.activeElement;
    const id=main.contains(focused)?focused.id:null;
    main.innerHTML=({overview,exports:exportsPage,warehouse,reports})[key()]();
    document.querySelectorAll('nav a').forEach(a=>{
      if(a.hash==='#'+key()) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    $('reset').disabled=busy;
    if(id && $(id)) $(id).focus({preventScroll:true});
  }
  async function load(fail=false){
    if(busy)return;
    busy=true;
    const m=catalog[pinned], previous=data;
    const objects=m.parts.flatMap(p=>p.files);
    const missing=objects[1]||objects[0];
    try{
      const staged=await engine.stage(previous,m,k=>fail && k===missing?undefined:source.read(k));
      data=staged;
      message=previous===staged?'Already loaded. No rows changed.':'Loaded export '+m.counter+'. Checkpoint saved.';
      if(data!==previous) offset=0;
    }catch(e){
      message=e.message+'. Checkpoint stays at '+previous.checkpoint+'.';
    }finally{
      runs.push('Export '+m.counter+' · '+message);
      busy=false;
      draw();
    }
  }
  function download(name,body,mime){
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([body],{type:mime}));
    a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function pick(i){pinned=i;message='';if(key()==='exports')draw();else location.hash='exports';}
  main.onclick=e=>{
    const b=e.target.closest('button');
    if(!b || busy)return;
    if(b.hasAttribute('data-pick'))return pick(Number(b.dataset.pick));
    switch (b.id) {
      case 'reset-mobile':return resetData();
      case 'next': return pick(Math.min(catalog.length-1,data.checkpoint));
      case 'fail': return load(true);
      case 'load': return load();
      case 'manifest': return download('export-'+(pinned+1)+'.json',JSON.stringify(catalog[pinned],null,2),'application/json');
      case 'csv': return download(table+'.csv',engine.csv(table,data.tables[table]),'text/csv');
      case 'prev': offset-=size;break;
      case 'more': offset+=size;break;
    }
    draw();
  };
  main.onchange=e=>{
    const v=e.target.value;
    switch(e.target.id){
      case 'batch': return pick(Number(v));
      case 'table': table=v;offset=0;break;
      case 'account': account=v;break;
      case 'day': day=v;break;
    }
    draw();
  };
  function resetData(){
    if(busy)return;
    data=engine.empty(source.app);pinned=offset=0;account=day=message='';runs=[];draw();
  }
  $('reset').onclick=resetData;
  await load(); pinned=1;message='';draw();
  const {articles,routes,visitor,reply}=helpContent;
  let session, activeChat=false;
  try { session=window.sessionStorage; } catch (_) {}
  function visibility({open,active}){
    activeChat=active;
    $('workspace').classList.toggle('with-help',open);
    $('help').setAttribute('aria-expanded',String(open));
    $('help').querySelector('span').textContent=open?'Close':activeChat?'Chat':'Help';
    if(!open) $('help').focus({preventScroll:true});
  }
  const center=mountCenter($('center'),{
    open:!demo && !small.matches,visitor,context:context(),onChange:visibility,
    exampleQuestion:demo==='chat'?'How do I retry an export with a missing file?':'',
    knowledge:CenterAdapters.localKnowledge(articles,routes),
    chat:CenterAdapters.localChat({reply,storage:session,key:demo?'kb-example-'+demo:'atlas-demo-session'}),
    notice:'Scripted replies. Use sample data only.',
    onNavigate(page){
      if(Object.keys(screens).includes(page))location.hash=page;
      if(small.matches)center.close();
    }
  });
  if(demo==='knowledge') center.openKnowledge();
  if(demo==='chat') await center.openChat();
  $('help').onclick=()=>{
    if(!$('center').hidden)return center.close();
    if(activeChat || demo==='chat')return center.openChat();
    if(demo==='knowledge')return center.openKnowledge();
    center.open();
  };
  document.querySelector('nav').addEventListener('click',e=>{
    if(small.matches && e.target.closest('a') && !$('center').hidden)center.close();
  });
  window.addEventListener('hashchange',()=>{
    draw();center.setContext(context());
  });
})();
