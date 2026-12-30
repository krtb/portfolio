import Link from "next/link";
import { ProjectFigure } from "@/components/project-figure";
import { fourPixels as post } from "@/data/posts";

export const metadata = {
  title: post.title + ", Kurt Bauer",
  description: post.description,
  alternates: { canonical: "https://kurtbauer.org" + post.href },
};

export default function FourPixelsOfDepth() {
  return (
    <article className="blog-post">
      <div className="post-meta">
        <Link href="/blog">Blog</Link> / Post {post.number} · <time dateTime={post.date}>{post.displayDate}</time>
      </div>
      <h1>{post.title}</h1>
      <p className="post-byline">By Kurt Bauer</p>
      <p className="post-lead">I wanted the diagrams on my portfolio to look like I could slide a fingernail under them.</p>
      <p>The reference was sitting behind my browser. My desktop wallpaper shows a grinning yellow charm on a metal chain. A sliver of light runs along the top of each link. Cover that line with your finger and the metal starts to look flat.</p>
      <p>When Scout, my AI coding assistant, and I were working on this site, I kept coming back to that little reflection. How little light could I get away with?</p>

      <section>
        <h2>Take the light apart</h2>
        <p>Start by switching off the shadow. Watch the lower corners of the diagram. Then take away the edge and the rim. The drawing stays exactly where it is.</p>
        <div className="depth-demo">
          <fieldset>
            <legend>Layers on the diagram</legend>
            <div className="depth-controls">
              <label><input type="checkbox" name="rim" defaultChecked />Rim</label>
              <label><input type="checkbox" name="edge" defaultChecked />Edge</label>
              <label><input type="checkbox" name="shadow" defaultChecked />Shadow</label>
            </div>
          </fieldset>
          <ProjectFigure slug="agent-outcome-harness" />
        </div>
        <p>The diagram shows a bug I care about. Someone asks for one replacement. The first check shows one box. By the time the agent is ready to reply, there are two. I wanted someone waiting for a package to spot the problem as quickly as someone reading the Python test.</p>
        <p>These three shadows draw the outline, the lower edge and the shadow on the page.</p>
        <pre><code>{'.kb-opal .flow-plate svg {\n  border-radius: 3.1% / 3.65%;\n  box-shadow:\n    0 0 0 1px #536f934d,\n    0 2px 0 #8092b3,\n    0 8px 16px -7px #18294442;\n}'}</code></pre>
        <p>My first version had a bright line floating one pixel above the drawing. I kept wanting to nudge it back into place. Now a thin outline hugs all four sides. A highlight sits just inside the upper left corner and fades as it travels across the face. Switch off Rim and watch that corner. The second shadow gives the bottom edge two pixels of thickness.</p>
        <p>The third shadow falls eight pixels below the drawing. The negative spread pulls it inward before the blur softens it. Leave the first two layers on and switch this one off. The diagram still has thickness, but it settles back onto the page.</p>
      </section>

      <section>
        <h2>Where the four pixels went</h2>
        <p>I tried the same light on the title. Follow the curve above the O, then look at the strip of mint underneath it.</p>
        <div className="opal-sample"><span className="opal-type">Opal</span></div>
        <pre><code>{'box-shadow:\n  inset 1px 2px 1px #d6faff80,\n  inset -1px -2px 1px #08142b80,\n  0 2px 0 #8096c1,\n  0 4px 0 #8ed4a1,\n  0 8px 10px -5px #10234866;'}</code></pre>
        <p>The first two layers bevel the face. Light catches the top and left edges, and the opposite edges fall into shade. Underneath, two pixels of blue cover half of a four-pixel mint shadow. That leaves two pixels of each color. The last layer softens the shadow where the title meets the page.</p>
        <p>I found that mint in my terminal, in the little green dot next to <code>ollama up</code>. I liked the idea of a color I associated with something working quietly in the background.</p>
      </section>

      <section>
        <h2>Light that turns a corner</h2>
        <p>Opal started with a strip of teal and purple across my Firefox tabs. I tried sepia for the page, hoping for the warmth of paper. Even the icons turned yellow. It took a screenshot to see what the color values had missed.</p>
        <p>We’d named the theme <code>sepia</code>. Tailwind uses that same class for a filter. The browser could report the background color I’d asked for and still tint the whole page afterward. We gave Opal its own class, <code>kb-opal</code>, and added a test that samples the pixels in the page margin.</p>
        <p>Opal is now the theme that greets you on your first visit. I kept the reading surface a soft blue-gray and moved the warmth into the navigation bar. A narrow beam of light passes over a slower wash of blue and plum. As the two CSS gradients cross, the beam seems to bend like a reflection on curved glass.</p>
        <p>Move the navigation to the left and the light travels down the rail. The letters stay still. If you’ve asked your device to reduce motion, the light holds still, too.</p>
      </section>

      <section>
        <h2>What belongs inside the line</h2>
        <p>I’ve spent years looking up how to build things on MDN. One evening I found myself studying the rounded corners on its news cards. I could tell where one story ended and the next began before I’d read either headline.</p>
        <p>I borrowed those corners and drew a thin mint line around each project. On a wide screen, the explanation sits beside the diagram. On a phone, it sits above it. The outline tells you the two still belong together.</p>
        <p>That’s the part of the design I’d keep even if I took every shadow away. When you scroll down to that second box, you should still know who asked for the first one.</p>
      </section>
      <div className="post-links">
        <Link href="/about#site">Design credits</Link>
        <Link href="/projects#agent-outcome-harness">See the shipment example</Link>
        <Link href="/blog">All posts</Link>
      </div>
    </article>
  );
}
