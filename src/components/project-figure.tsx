import type { ReactNode } from "react";

const figures: Record<string, [string, string | null, ReactNode]> = {
  "agent-outcome-harness": [
    "One Request, Two Shipments",
    "The carrier showed one shipment at first. In this simulation, my harness caught a second shipment just before the agent replied.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 268" width="720" height="536" role="img" aria-labelledby="agent-outcome-harness-title" aria-describedby="agent-outcome-harness-desc" fontFamily="Arial, sans-serif">
      <title id="agent-outcome-harness-title">One Request, Two Shipments</title>
      <desc id="agent-outcome-harness-desc">In a simulated order, the first check finds one shipment. The carrier accepts a second shipment before the reply. The final check finds two and flags the duplicate.</desc>
      <rect x="0" y="0" width="360" height="268" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <g transform="translate(19 16)">
        <path d="M0 6 12 0l12 6v14l-12 6-12-6zM0 6l12 6 12-6M12 12v14M6 3l12 6v5" stroke="var(--plate-mint)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <text x="55" y="35" fontSize="19" fill="var(--plate-ink)" fontWeight="bold">One replacement requested</text>
      <path d="M18 56H342" stroke="var(--plate-edge)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M32 89V220" stroke="var(--plate-line)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="32" cy="88" r="11" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.7"/>
      <g transform="translate(32 88)">
        <path d="M-6 0l4 4 8-9" stroke="var(--plate-mint)" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <text x="57" y="85" fontSize="18" fill="var(--plate-ink)" fontWeight="bold">First check</text>
      <text x="57" y="107" fontSize="16" fill="var(--plate-sub)">One shipment on record.</text>
      <circle cx="32" cy="149" r="11" fill="var(--plate-rose)" stroke="var(--plate-pink)" strokeWidth="1.7"/>
      <path d="M27 149h10m-5-5v10" stroke="var(--plate-pink)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="57" y="146" fontSize="18" fill="var(--plate-pink)" fontWeight="bold">Before the reply</text>
      <text x="57" y="168" fontSize="16" fill="var(--plate-sub)">The carrier accepts a second.</text>
      <rect x="12" y="190" width="336" height="65" rx="10" fill="var(--plate-rose)" stroke="none" strokeWidth="1"/>
      <circle cx="32" cy="220" r="11" fill="var(--plate-bg)" stroke="var(--plate-pink)" strokeWidth="1.7"/>
      <path d="M29 216v8m6-8v8" stroke="var(--plate-pink)" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="57" y="216" fontSize="17" fill="var(--plate-ink)" fontWeight="bold">Final check catches a duplicate</text>
      <text x="57" y="238" fontSize="16" fill="var(--plate-ink)">Two shipments for one request.</text>
      <g transform="translate(302 75)">
        <path d="M0 6 12 0l12 6v14l-12 6-12-6zM0 6l12 6 12-6M12 12v14M6 3l12 6v5" stroke="var(--plate-mint)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(302 133)">
        <path d="M0 6 12 0l12 6v14l-12 6-12-6zM0 6l12 6 12-6M12 12v14M6 3l12 6v5" stroke="var(--plate-pink)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </svg>,
  ],
  "second-reader": [
    "What the Script Measures",
    "My script reports usage and estimated cost for a Claude API call. I still need to test whether a checklist improves the review.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" width="720" height="540" role="img" aria-labelledby="second-reader-title" aria-describedby="second-reader-desc" fontFamily="Arial, sans-serif">
      <title id="second-reader-title">What the Script Measures</title>
      <desc id="second-reader-desc">Today the script measures tokens and estimated cost. A planned comparison will count missed defects and false alarms with and without a checklist.</desc>
      <rect x="0" y="0" width="360" height="270" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <rect x="12" y="12" width="336" height="105" rx="9" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <text x="27" y="37" fontSize="13" fill="var(--plate-mint)" fontWeight="bold" letterSpacing="1.05">WORKING TODAY</text>
      <text x="27" y="63" fontSize="20" fill="var(--plate-ink)" fontWeight="bold">Claude API call</text>
      <g transform="translate(282 21)">
        <path d="M0 0h42v49l-7-4-7 4-7-4-7 4-7-4-7 4zM8 11h26M8 19h11m7 0h8M8 28h11m7 0h8" stroke="var(--plate-mint)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <rect x="26" y="78" width="133" height="28" rx="6" fill="var(--plate-wash)" stroke="none" strokeWidth="1"/>
      <rect x="167" y="78" width="165" height="28" rx="6" fill="var(--plate-wash)" stroke="none" strokeWidth="1"/>
      <text x="92" y="97" fontSize="16" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">Token count</text>
      <text x="249" y="97" fontSize="16" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">Estimated cost</text>
      <rect x="12" y="131" width="336" height="126" rx="9" fill="var(--plate-bg)" stroke="var(--plate-line)" strokeWidth="1.4" strokeDasharray="5 5"/>
      <text x="27" y="157" fontSize="13" fill="var(--plate-pink)" fontWeight="bold" letterSpacing="1.05">PLANNED TEST</text>
      <text x="27" y="182" fontSize="19" fill="var(--plate-ink)" fontWeight="bold">Does a checklist help?</text>
      <text x="27" y="205" fontSize="16" fill="var(--plate-sub)">Compare reviews with and without it.</text>
      <circle cx="33" cy="232" r="6" fill="var(--plate-bg)" stroke="var(--plate-pink)" strokeWidth="1.7"/>
      <path d="M30 232h6" stroke="var(--plate-pink)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="46" y="237" fontSize="15.5" fill="var(--plate-ink)">Missed defects</text>
      <path d="M192 225l7 13h-14zM192 230v2" stroke="var(--plate-pink)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="206" y="237" fontSize="15.5" fill="var(--plate-ink)">False alarms</text>
    </svg>,
  ],
  "predict-model-delivery": [
    "Does Day 30 Count?",
    "In this example, adding an equals sign includes day 30. My test flags the difference so a customer engineer can check whether the change was intentional.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 321" width="720" height="642" role="img" aria-labelledby="predict-model-delivery-title" aria-describedby="predict-model-delivery-desc" fontFamily="Arial, sans-serif">
      <title id="predict-model-delivery-title">Does Day 30 Count?</title>
      <desc id="predict-model-delivery-desc">I wrote the YAML specifications. Two colleagues wrote the SQL generation. My golden-file tests compare generated SQL with a saved example. An illustrative change from greater than 30 to greater than or equal to 30 includes day 30.</desc>
      <rect x="0" y="0" width="360" height="321" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <path d="M32 32V149" stroke="var(--plate-line)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="32" cy="31" r="14" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.2"/>
      <text x="32" y="36" fontSize="15" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">1</text>
      <text x="59" y="30" fontSize="17.5" fill="var(--plate-ink)" fontWeight="bold">Model specification</text>
      <text x="59" y="50" fontSize="15.5" fill="var(--plate-sub)">I define the model in YAML.</text>
      <circle cx="32" cy="89" r="14" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.2"/>
      <text x="32" y="94" fontSize="15" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">2</text>
      <text x="59" y="88" fontSize="17.5" fill="var(--plate-ink)" fontWeight="bold">SQL generation in Python</text>
      <text x="59" y="108" fontSize="15.5" fill="var(--plate-sub)">Two colleagues wrote the generators.</text>
      <circle cx="32" cy="147" r="14" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.2"/>
      <text x="32" y="152" fontSize="15" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">3</text>
      <text x="59" y="146" fontSize="17.5" fill="var(--plate-ink)" fontWeight="bold">Golden-file test</text>
      <text x="59" y="166" fontSize="15.5" fill="var(--plate-sub)">My test flags changes to the SQL.</text>
      <rect x="13" y="188" width="334" height="120" rx="10" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <text x="27" y="213" fontSize="13" fill="var(--plate-mint)" fontWeight="bold" letterSpacing="1.05">EXAMPLE · REVIEW THE SQL</text>
      <text x="27" y="244" fontSize="16" fill="var(--plate-sub)">Saved</text>
      <text x="27" y="281" fontSize="16" fill="var(--plate-sub)">Generated</text>
      <path d="M26 258H333" stroke="var(--plate-edge)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="150" y="244" fontSize="18" fill="var(--plate-ink)" fontWeight="bold" fontFamily="monospace">days &gt; 30</text>
      <rect x="144" y="262" width="119" height="27" rx="4" fill="var(--plate-rose)" stroke="none" strokeWidth="1"/>
      <text x="150" y="281" fontSize="18" fill="var(--plate-pink)" fontWeight="bold" fontFamily="monospace">days &gt;= 30</text>
      <path d="M295 234h11v42h-11m5-5-5 5 5 5" stroke="var(--plate-mint)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>,
  ],
  "data-sync": [
    "Two Questions, Two Data Paths",
    "I helped the bank’s engineers decide how fresh the data needed to be. A daily export could answer a question about trends and still miss what a caller did this morning.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 304" width="720" height="608" role="img" aria-labelledby="sync-title" aria-describedby="sync-desc">
      <title id="sync-title">Two ways to use Pendo product data</title>
      <desc id="sync-desc">Proposed for a bank. Contact center agents could query recent activity through Pendo MCP. Analysts could join daily Data Sync exports with bank records in AWS.</desc>
      <rect width="360" height="304" rx="14" fill="var(--plate-bg)"/>
      <g fontFamily="Arial, sans-serif" fill="var(--plate-ink)">
        <g fill="none" stroke="var(--sync-branch)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          <rect x="18" y="17" width="32" height="26" rx="5"/>
          <path d="M23 32h5l4-9 5 14 4-8h4"/>
          <path d="M34 44v161q0 8 8 8h16M34 94q0 8 8 8h16M53 97l5 5-5 5M53 208l5 5-5 5"/>
        </g>
        <text x="65" y="36" fontSize="19" fontWeight="bold">Pendo product data</text>
        <g fill="var(--plate-panel)" stroke="var(--sync-outline)">
          <rect x="66" y="60" width="278" height="104" rx="9"/>
          <rect x="66" y="175" width="278" height="112" rx="9"/>
        </g>
        <g fill="var(--plate-mint)" fontSize="12" fontWeight="bold" letterSpacing="1.3">
          <text x="82" y="82">CONTACT CENTER</text>
          <text x="82" y="198">DATA TEAM</text>
        </g>
        <g fontSize="17" fontWeight="bold">
          <text x="82" y="108">Where did the caller get stuck?</text>
          <text x="82" y="224">What changes over time?</text>
        </g>
        <g fill="var(--plate-sub)" fontSize="15">
          <text x="82" y="132">Look up recent app activity</text>
          <text x="82" y="151">on demand with <tspan fill="var(--plate-pink)" fontWeight="bold">Pendo MCP</tspan>.</text>
          <text x="82" y="248">Join daily <tspan fill="var(--plate-pink)" fontWeight="bold">Data Sync</tspan> exports</text>
          <text x="82" y="268">with bank records in AWS.</text>
        </g>
        <g fill="none" stroke="var(--plate-mint)" strokeWidth="1.65" strokeLinecap="round">
          <path d="M307 80v-3a9 9 0 0 1 18 0v5q0 5-8 5"/>
          <rect x="307" y="76" width="4" height="7" rx="1"/>
          <rect x="321" y="76" width="4" height="7" rx="1"/>
          <ellipse cx="316" cy="188" rx="9" ry="3"/>
          <path d="M307 188v12c0 4 18 4 18 0v-12m-18 6c0 4 18 4 18 0"/>
        </g>
      </g>
    </svg>,
  ],
  "migration-tools": [
    "Which Save Button Counts?",
    "In this example, the migration tool must point the tag at page 42 in the new subscription. Matching the word “Save” alone would count clicks on both pages.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 303" width="720" height="606" role="img" aria-labelledby="migration-tools-title" aria-describedby="migration-tools-desc" fontFamily="Arial, sans-serif">
      <title id="migration-tools-title">Which Save Button Counts?</title>
      <desc id="migration-tools-desc">Illustrative page IDs. A Billing tag targeting page 17 must point to page 42 in the new subscription. Only the Billing Save button counts. The button with the same label in account settings is excluded.</desc>
      <rect x="0" y="0" width="360" height="303" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <text x="15" y="28" fontSize="13" fill="var(--plate-mint)" fontWeight="bold" letterSpacing="1.05">BILLING PAGE · EXAMPLE</text>
      <rect x="13" y="43" width="139" height="65" rx="9" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <rect x="208" y="43" width="139" height="65" rx="9" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <g transform="translate(163 76)">
        <path d="M0 0h34m-6 -5 6 5-6 5" stroke="var(--plate-mint)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <text x="82" y="67" fontSize="14" fill="var(--plate-sub)" fontWeight="bold" textAnchor="middle">Old subscription</text>
      <text x="82" y="94" fontSize="20" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">ID 17</text>
      <text x="277" y="67" fontSize="14" fill="var(--plate-sub)" fontWeight="bold" textAnchor="middle">New subscription</text>
      <text x="277" y="94" fontSize="20" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">ID 42</text>
      <path d="M277 108v9H92v25m-5-6 5 6 5-6" stroke="var(--plate-mint)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <g transform="translate(13 148)">
        <rect x="0" y="0" width="158" height="105" rx="8" fill="var(--plate-panel)" stroke="var(--plate-mint)" strokeWidth="1.4"/>
        <path d="M1 25H157" stroke="var(--plate-edge)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="20" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="28" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <text x="79" y="49" fontSize="16" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">Billing</text>
        <rect x="37" y="61" width="84" height="32" rx="6" fill="var(--plate-mint)" stroke="none" strokeWidth="1"/>
        <text x="79" y="83" fontSize="16" fill="var(--plate-bg)" fontWeight="bold" textAnchor="middle">Save</text>
        <g transform="translate(35 131)">
          <path d="M-6 0l4 4 8-9" stroke="var(--plate-mint)" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <text x="90" y="136" fontSize="16" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">Counted</text>
      </g>
      <g transform="translate(189 148)">
        <rect x="0" y="0" width="158" height="105" rx="8" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1.4"/>
        <path d="M1 25H157" stroke="var(--plate-edge)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="20" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="28" cy="13" r="2" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <text x="79" y="49" fontSize="16" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">Account settings</text>
        <rect x="37" y="61" width="84" height="32" rx="6" fill="var(--plate-edge)" stroke="none" strokeWidth="1"/>
        <text x="79" y="83" fontSize="16" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">Save</text>
        <path d="M23 131h12" stroke="var(--plate-line)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="90" y="136" fontSize="16" fill="var(--plate-sub)" fontWeight="bold" textAnchor="middle">Excluded</text>
      </g>
    </svg>,
  ],
  "salesforce-knowledge": [
    "Five Pages, Two Causes",
    "I raised the spreadsheet read limit and verified four fixes in production. The fifth page still needed a row in the spreadsheet.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 263" width="720" height="526" role="img" aria-labelledby="salesforce-knowledge-title" aria-describedby="salesforce-knowledge-desc" fontFamily="Arial, sans-serif">
      <title id="salesforce-knowledge-title">Five Pages, Two Causes</title>
      <desc id="salesforce-knowledge-desc">Five app pages had missing article suggestions. Four mappings existed beyond the spreadsheet read limit. The fifth mapping was missing from the spreadsheet.</desc>
      <rect x="0" y="0" width="360" height="263" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <text x="18" y="32" fontSize="19" fill="var(--plate-ink)" fontWeight="bold">Five pages had no suggestions</text>
      <g transform="translate(23 51)">
        <path d="M0 0h14l6 6v19H0zM14 0v6h6M5 12h10M5 17h7" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(59 51)">
        <path d="M0 0h14l6 6v19H0zM14 0v6h6M5 12h10M5 17h7" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(95 51)">
        <path d="M0 0h14l6 6v19H0zM14 0v6h6M5 12h10M5 17h7" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(131 51)">
        <path d="M0 0h14l6 6v19H0zM14 0v6h6M5 12h10M5 17h7" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(294 51)">
        <path d="M0 0h14l6 6v19H0zM14 0v6h6M5 12h10M5 17h7" stroke="var(--plate-pink)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <path d="M22 84v6h130v-6M87 90v17m-5-5 5 5 5-5" stroke="var(--plate-mint)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M304 85v22m-5-5 5 5 5-5" stroke="var(--plate-pink)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="12" y="115" width="164" height="136" rx="8" fill="var(--plate-wash)" stroke="none" strokeWidth="1"/>
      <rect x="184" y="115" width="164" height="136" rx="8" fill="var(--plate-rose)" stroke="none" strokeWidth="1"/>
      <text x="25" y="144" fontSize="19" fill="var(--plate-mint)" fontWeight="bold">4 recovered</text>
      <text x="197" y="144" fontSize="19" fill="var(--plate-pink)" fontWeight="bold">1 missing</text>
      <text x="25" y="171" fontSize="16" fill="var(--plate-ink)">Rows existed</text>
      <text x="25" y="192" fontSize="16" fill="var(--plate-ink)">past the limit.</text>
      <text x="197" y="171" fontSize="16" fill="var(--plate-ink)">The sheet had</text>
      <text x="197" y="192" fontSize="16" fill="var(--plate-ink)">no matching row.</text>
      <path d="M25 208h136" stroke="var(--plate-line)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M197 208h136" stroke="var(--plate-line)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="25" y="234" fontSize="16" fill="var(--plate-mint)" fontWeight="bold">Limit raised</text>
      <text x="197" y="234" fontSize="16" fill="var(--plate-pink)" fontWeight="bold">Row needed</text>
    </svg>,
  ],
  "salesforce-embedded-chat": [
    "Which Panel Should Be Open?",
    "I closed the help panel when CXone restored a conversation. In Salesforce, I used a MutationObserver to bring help back when the user minimized or closed chat.",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 315" width="720" height="630" role="img" aria-labelledby="salesforce-embedded-chat-title" aria-describedby="salesforce-embedded-chat-desc" fontFamily="Arial, sans-serif">
      <title id="salesforce-embedded-chat-title">Which Panel Should Be Open?</title>
      <desc id="salesforce-embedded-chat-desc">Two separate integrations. After a refresh, NiCE CXone restores an existing chat and the help panel closes. Minimizing or closing Salesforce Enhanced Chat brings back the help panel.</desc>
      <rect x="0" y="0" width="360" height="315" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <rect x="10" y="10" width="340" height="140" rx="10" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <text x="26" y="36" fontSize="18" fill="var(--plate-mint)" fontWeight="bold">NiCE CXone</text>
      <g transform="translate(18 52)">
        <g transform="translate(190 0)">
          <rect x="0" y="0" width="104" height="65" rx="7" fill="var(--plate-panel)" stroke="var(--plate-line)" strokeWidth="1.2"/>
          <path d="M1 14h102" stroke="var(--plate-line)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="9" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
          <circle cx="16" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
          <circle cx="23" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
          <path d="M9 24h22M9 31h15M9 38h26" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M42 21h46v12H53l-6 5v-5h-5zM95 41H59v11h26l6 5v-5h4z" stroke="var(--plate-pink)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M50 27h21M69 46h17" stroke="var(--plate-pink)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <g transform="translate(145 33)">
          <path d="M0 0h30m-6 -5 6 5-6 5" stroke="var(--plate-mint)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <path d="M19 31a12 12 0 1 1 3 11M19 22v10h10" stroke="var(--plate-mint)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="52" y="30" fontSize="16" fill="var(--plate-ink)" fontWeight="bold">Page</text>
        <text x="52" y="49" fontSize="16" fill="var(--plate-ink)" fontWeight="bold">refresh</text>
      </g>
      <text x="180" y="138" fontSize="16" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">If chat resumes, help closes.</text>
      <rect x="10" y="163" width="340" height="142" rx="10" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <text x="26" y="190" fontSize="18" fill="var(--plate-mint)" fontWeight="bold">Salesforce Enhanced Chat</text>
      <g transform="translate(32 203)">
        <rect x="0" y="0" width="104" height="65" rx="7" fill="var(--plate-panel)" stroke="var(--plate-line)" strokeWidth="1.2"/>
        <path d="M1 14h102" stroke="var(--plate-line)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="16" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="23" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <path d="M9 24h22M9 31h15M9 38h26" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M42 21h46v12H53l-6 5v-5h-5zM95 41H59v11h26l6 5v-5h4z" stroke="var(--plate-pink)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M50 27h21M69 46h17" stroke="var(--plate-pink)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(163 235)">
        <path d="M0 0h30m-6 -5 6 5-6 5" stroke="var(--plate-mint)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g transform="translate(208 203)">
        <rect x="0" y="0" width="104" height="65" rx="7" fill="var(--plate-panel)" stroke="var(--plate-line)" strokeWidth="1.2"/>
        <path d="M1 14h102" stroke="var(--plate-line)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="16" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <circle cx="23" cy="7" r="1.7" fill="var(--plate-line)" stroke="none" strokeWidth="1.7"/>
        <path d="M9 24h22M9 31h15M9 38h26" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="43" y="20" width="54" height="39" rx="4" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.3"/>
        <circle cx="53" cy="30" r="4" fill="var(--plate-mint)" stroke="none" strokeWidth="1.7"/>
        <path d="M62 30h26M51 41h36M51 49h22" stroke="var(--plate-mint)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <circle cx="128" cy="211" r="12" fill="var(--plate-ink)" stroke="var(--plate-bg)" strokeWidth="1.6"/>
      <path d="M123 213h10" stroke="var(--plate-bg)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="180" y="291" fontSize="15.5" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">Minimize or close chat to return to help.</text>
    </svg>,
  ],
  "visitor-id-remapping": [
    "One Example of a Many-to-One Merge",
    null,
    <svg viewBox="0 0 120 90" aria-hidden="true" fill="none" strokeLinecap="square" strokeLinejoin="miter">
      <polyline points="29,19 46,19 46,45 56,45" stroke="var(--ink)" strokeWidth="1.75"/>
      <polyline points="29,36 56,36 56,45" stroke="var(--ink)" strokeWidth="1.75"/>
      <polyline points="29,54 56,54 56,45" stroke="var(--ink)" strokeWidth="1.75"/>
      <polyline points="29,71 46,71 46,45" stroke="var(--ink)" strokeWidth="1.75"/>
      <line x1="56" y1="45" x2="82" y2="45" stroke="var(--mint)" strokeWidth="2.5"/>
      <circle cx="24" cy="19" r="5" stroke="var(--ink)" strokeWidth="2" fill="var(--bg)"/>
      <circle cx="24" cy="36" r="5" stroke="var(--ink)" strokeWidth="2" fill="var(--bg)"/>
      <circle cx="24" cy="54" r="5" stroke="var(--ink)" strokeWidth="2" fill="var(--bg)"/>
      <circle cx="24" cy="71" r="5" stroke="var(--ink)" strokeWidth="2" fill="var(--bg)"/>
      <circle cx="93" cy="45" r="10.5" stroke="var(--mint)" strokeWidth="2.25" fill="var(--bg)"/>
      <polyline points="88,45 91.5,48.5 98.5,41.5" stroke="var(--mint)" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>,
  ],
  "android-compliance": [
    "Seven Revisions to Acceptance",
    null,
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 269" width="720" height="538" role="img" aria-labelledby="android-compliance-title" aria-describedby="android-compliance-desc" fontFamily="Arial, sans-serif">
      <title id="android-compliance-title">Seven Revisions to Acceptance</title>
      <desc id="android-compliance-desc">The device manufacturer reviewed the Android SDK dependencies. Seven revisions of the compliance package led to acceptance.</desc>
      <rect x="0" y="0" width="360" height="269" rx="14" fill="var(--plate-bg)" stroke="none" strokeWidth="1"/>
      <rect x="14" y="13" width="332" height="72" rx="9" fill="var(--plate-panel)" stroke="var(--plate-edge)" strokeWidth="1"/>
      <g transform="translate(27 24)">
        <rect x="0" y="0" width="33" height="49" rx="5" fill="var(--plate-bg)" stroke="var(--plate-mint)" strokeWidth="1.7"/>
        <path d="M11 6h11M14 43h5M17 17v6m-8 4v-4h16v4" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="17" cy="15" r="3" fill="var(--plate-mint)" stroke="none" strokeWidth="1.7"/>
        <circle cx="9" cy="30" r="3" fill="var(--plate-mint)" stroke="none" strokeWidth="1.7"/>
        <circle cx="25" cy="30" r="3" fill="var(--plate-mint)" stroke="none" strokeWidth="1.7"/>
      </g>
      <text x="78" y="43" fontSize="18" fill="var(--plate-ink)" fontWeight="bold">Android SDK dependencies</text>
      <text x="78" y="66" fontSize="16" fill="var(--plate-sub)">Device manufacturer review</text>
      <text x="17" y="112" fontSize="13" fill="var(--plate-sub)" fontWeight="bold" letterSpacing="1.05">COMPLIANCE PACKAGE REVISIONS</text>
      <g transform="translate(18 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">1</text>
      </g>
      <g transform="translate(67 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">2</text>
      </g>
      <g transform="translate(116 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">3</text>
      </g>
      <g transform="translate(165 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">4</text>
      </g>
      <g transform="translate(214 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">5</text>
      </g>
      <g transform="translate(263 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-ink)" fontWeight="bold" textAnchor="middle">6</text>
      </g>
      <g transform="translate(312 129)">
        <path d="M0 0h21l10 10v32H0zM21 0v10h10" stroke="var(--plate-mint)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="15.5" y="31" fontSize="17" fill="var(--plate-mint)" fontWeight="bold" textAnchor="middle">7</text>
      </g>
      <path d="M327 174v19m-5-6 5 5 5-6" stroke="var(--plate-mint)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="14" y="200" width="332" height="55" rx="9" fill="var(--plate-wash)" stroke="none" strokeWidth="1"/>
      <circle cx="42" cy="228" r="12" fill="var(--plate-wash)" stroke="var(--plate-mint)" strokeWidth="1.7"/>
      <g transform="translate(42 228)">
        <path d="M-6 0l4 4 8-9" stroke="var(--plate-mint)" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <text x="68" y="234" fontSize="19" fill="var(--plate-mint)" fontWeight="bold">Package accepted</text>
    </svg>,
  ],
};

export function ProjectFigure({ slug, detail }: { slug: string; detail?: string }) {
  const figure = figures[slug];
  if (!figure) return null;
  const [title, caption, drawing] = figure;
  return (
    <figure className={slug === "visitor-id-remapping" ? "flow-plate merge" : "flow-plate"}>
      {drawing}
      <figcaption><strong>{title}</strong>{caption ?? detail}</figcaption>
    </figure>
  );
}
