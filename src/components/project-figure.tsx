import { type Locale } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import type { ReactNode } from "react";

type Diagram = {
  title: string;
  caption: string | null;
  description: string;
  label: string;
  labelWidth: number;
  icon: ReactNode;
  body: ReactNode;
  resultIcon: ReactNode;
  result: string;
  note: string;
};

// Keep the frame and the result strip in one place for every project.
function diagrams(t: (s: string) => string): Record<string, Diagram> {
  return {
  "agent-outcome-harness": {
    title: t("One Request, Two Shipments"),
    caption: t("The carrier showed one shipment at first. In this simulation, my harness caught a second shipment just before the agent replied."),
    description: t("A simulated order for one replacement shows one shipment at the first check and two at the final check. The harness catches the duplicate before the reply."),
    label: t("Agent Outcome Harness"),
    labelWidth: 280,
    icon: <g transform="translate(96 34) scale(1)"><path d="M0-10l10 5V5L0 10l-10-5V-5zM-10-5 0 0l10-5M0 0v10M-5-7.5 5-2.5V1" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <text x="210" y="83" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("One replacement requested")}</text>
        <rect x="16" y="99" width="174" height="147" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="230" y="99" width="174" height="147" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.6"/>
        <text x="103" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("First check")}</text>
        <text x="317" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Final check")}</text>
        <g transform="translate(103 161) scale(1)"><path d="M0-22 21-12V12L0 22-21 12V-12Z" fill="var(--fig-subtle, #203650)" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/><path d="M-21-12 0-2 21-12M0-2v24M-11-17 10-7v8M-16 2l7 3m-7 1 7 3" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/></g>
        <g transform="translate(292 161) scale(1)"><path d="M0-22 21-12V12L0 22-21 12V-12Z" fill="var(--fig-subtle, #203650)" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/><path d="M-21-12 0-2 21-12M0-2v24M-11-17 10-7v8M-16 2l7 3m-7 1 7 3" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/></g>
        <g transform="translate(342 161) scale(1)"><path d="M0-22 21-12V12L0 22-21 12V-12Z" fill="var(--fig-tint, #30274c)" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/><path d="M-21-12 0-2 21-12M0-2v24M-11-17 10-7v8M-16 2l7 3m-7 1 7 3" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/></g>
        <path d="M196 172h27m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M30 198h146M244 198h146" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="103" y="227" fontSize="18" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("1 shipment")}</text>
        <text x="317" y="227" fontSize="18" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold" textAnchor="middle">{t("2 shipments")}</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M0-10l11 19h-22zM0-3v5M0 5v.4" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Duplicate detected"),
    note: t("The count changed before the reply."),
  },
  "second-reader": {
    title: t("What the Script Measures"),
    caption: t("My script reports usage and estimated cost for a Claude API call. I still need to test whether a checklist improves the review."),
    description: t("Second Reader reports token usage and estimated cost for a Claude API request. A planned test will compare missed defects and false alarms with and without a review checklist."),
    label: t("Second Reader"),
    labelWidth: 196,
    icon: <g transform="translate(138 34) scale(1)"><path d="M-9-9H5V10H-9zM-5-4h6M-5 1l3 3 11-11" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <rect x="103" y="70" width="214" height="46" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(132 93) scale(1)"><path d="M-5-5l-5 5 5 5M5-5l5 5-5 5M2-9l-4 18" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="154" y="99" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Claude API call")}</text>
        <path d="M210 116v15H108v13m102-13h102v13M103 139l5 5 5-5M307 139l5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="11" y="151" width="194" height="103" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="215" y="151" width="194" height="103" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(108 183) scale(1)"><path d="M-18 7v-14h8V7zM-4 7v-23h8V7zM10 7V-3h8V7zM-20 12h40" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/></g>
        <g transform="translate(312 183) scale(1)"><circle cx="0" cy="0" r="16" fill="var(--fig-tint, #30274c)" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6"/><path d="M5-6q-4-3-8-1c-5 2-4 6 2 7 9 1 9 8 1 8-3 0-5-1-6-2M0-11v22" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="108" y="222" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Token count")}</text>
        <text x="312" y="222" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Estimated cost")}</text>
        <text x="108" y="242" fontSize="15" fill="var(--fig-muted, #b4c8de)" textAnchor="middle">{t("API usage")}</text>
        <text x="312" y="242" fontSize="15" fill="var(--fig-muted, #b4c8de)" textAnchor="middle">{t("Per request")}</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-10-5H9M4-10l5 5-5 5M10 5H-9M-4 10l-5-5 5-5" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Planned comparison"),
    note: t("Does a checklist improve reviews?"),
  },
  "predict-model-delivery": {
    title: t("Does Day 30 Count?"),
    caption: t("In this example, adding an equals sign includes day 30. My test flags the difference so a customer engineer can check whether the change was intentional."),
    description: t("A YAML model specification feeds Python code that generates SQL. A golden-file test compares days greater than 30 with days greater than or equal to 30. Only the new rule includes day 30."),
    label: t("Predict Model Delivery"),
    labelWidth: 258,
    icon: <g transform="translate(107 34) scale(1)"><path d="M-10 8h20M-9 3l6-6 5 3 7-9M4-9h5v5" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <rect x="16" y="71" width="110" height="67" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="155" y="71" width="110" height="67" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="294" y="71" width="110" height="67" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(71 93) scale(0.95)"><path d="M-8-10H2l6 6v14H-8zM2-10v6h6M-4 0h8M-4 5h6" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6415653633362468" strokeLinejoin="round" strokeLinecap="round"/></g>
        <g transform="translate(210 93) scale(1)"><path d="M-5-5l-5 5 5 5M5-5l5 5-5 5M2-9l-4 18" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>
        <g transform="translate(349 93) scale(1)"><path d="M-10-6c0-5 20-5 20 0s-20 5-20 0v12c0 5 20 5 20 0V-6M-10 0c0 5 20 5 20 0" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="71" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("YAML spec")}</text>
        <text x="210" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Python")}</text>
        <text x="349" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("SQL")}</text>
        <path d="M131 105h18m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M270 105h18m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="16" y="151" width="388" height="104" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <path d="M30 202H390" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="35" y="183" fontSize="17" fill="var(--fig-muted, #b4c8de)">{t("Saved SQL")}</text>
        <text x="35" y="234" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Generated SQL")}</text>
        <text fontFamily="Courier New, monospace" x="251" y="184" fontSize="18" fill="var(--fig-muted, #b4c8de)" fontWeight="bold">days &gt; 30</text>
        <rect x="239" y="211" width="148" height="34" rx="6" fill="var(--fig-tint, #30274c)" stroke="none" strokeWidth="1"/>
        <text fontFamily="Courier New, monospace" x="251" y="234" fontSize="18" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold">days &gt;= 30</text>
        <path d="M210 255v15m-5-5 5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-5-5l-5 5 5 5M5-5l5 5-5 5M2-9l-4 18" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Golden-file test"),
    note: t("The new rule includes day 30."),
  },
  "data-sync": {
    title: t("Who Loads the Data?"),
    caption: t("A change to a tagging rule can change which past clicks count. With Amazon S3, the bank would need to reload the affected data. A direct warehouse connector handles those corrections automatically."),
    description: t("Two Data Sync paths lead to a customer warehouse. In cloud storage, Pendo delivers Avro files for the customer to load. A direct connector lets Pendo write the tables. The customer manages downstream modeling in either case."),
    label: t("Pendo Data Sync"),
    labelWidth: 208,
    icon: <path d="M122 42V28h4v14zm8 0V24h4v18zm8 0V32h4v10z" fill="#83f0e7" stroke="none" strokeWidth="0" strokeLinejoin="round" strokeLinecap="round"/>,
    body: (
      <>
        <path d="M210 53v14H108v13m102-13h102v13M103 75l5 5 5-5M307 75l5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="11" y="86" width="194" height="151" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="215" y="86" width="194" height="151" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.6"/>
        <path d="M101 115h-3a6 6 0 0 1-1-12 10 10 0 0 1 19 0 6 6 0 0 1 1 12h-3M108 105v15m-5-5 5 5 5-5" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M300 98h24v20h-24zm0 6h24m-24 7h24m-16-7v14" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="108" y="143" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Cloud storage")}</text>
        <text x="312" y="143" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Direct connector")}</text>
        <text x="108" y="165" fontSize="15" fill="var(--fig-muted, #b4c8de)" textAnchor="middle">{t("e.g. Amazon S3")}</text>
        <text x="312" y="165" fontSize="15" fill="var(--fig-muted, #b4c8de)" textAnchor="middle">{t("e.g. Snowflake")}</text>
        <path d="M25 178h166m38 0h166" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="108" y="200" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Your team loads")}</text>
        <text x="108" y="220" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("the Avro files.")}</text>
        <text x="312" y="200" fontSize="16" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold" textAnchor="middle">{t("Pendo writes")}</text>
        <text x="312" y="220" fontSize="16" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold" textAnchor="middle">{t("the tables.")}</text>
        <path d="M108 237v18h204v-18m-102 18v15m-5-5 5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
      </>
    ),
    resultIcon: <path d="M33 304l13-8 13 8v18H33zm6 18v-12h14v12m-14-6h14" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>,
    result: t("Customer warehouse"),
    note: t("Your team joins and models the data."),
  },
  "migration-tools": {
    title: t("Which Save Button Counts?"),
    caption: t("In this example, the migration tool must point the tag at page 42 in the new subscription. Matching the word “Save” alone would count clicks on both pages."),
    description: t("A sample Billing page moves from ID 17 to ID 42. Two buttons say Save. The remapped tag counts the button on Billing and ignores the one in Account settings."),
    label: t("Customer Migration Tools"),
    labelWidth: 282,
    icon: <g transform="translate(95 34) scale(1)"><path d="M-10-5H9M4-10l5 5-5 5M10 5H-9M-4 10l-5-5 5-5" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <text x="210" y="81" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Billing page")}</text>
        <rect x="16" y="94" width="166" height="44" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="238" y="94" width="166" height="44" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.6"/>
        <text x="99" y="122" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Old ID 17")}</text>
        <text x="321" y="122" fontSize="17" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold" textAnchor="middle">{t("New ID 42")}</text>
        <path d="M192 116h36m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="16" y="150" width="388" height="108" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <path d="M31 204H389" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="31" y="183" fontSize="16" fill="var(--fig-ink, #f3f7ff)">{t("Billing")}</text>
        <rect x="174" y="162" width="74" height="30" rx="6" fill="#254d7e" stroke="none" strokeWidth="1"/>
        <text x="211" y="183" fontSize="16" fill="#fafcff" fontWeight="bold" textAnchor="middle">{t("Save")}</text>
        <g transform="translate(276 177) scale(0.8)"><path d="M-10 0l7 7 13-14" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.788854381999832" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="293" y="183" fontSize="16" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold">{t("Counted")}</text>
        <text x="31" y="237" fontSize="16" fill="var(--fig-ink, #f3f7ff)">{t("Account settings")}</text>
        <rect x="174" y="216" width="74" height="30" rx="6" fill="#254d7e" stroke="none" strokeWidth="1"/>
        <text x="211" y="237" fontSize="16" fill="#fafcff" fontWeight="bold" textAnchor="middle">{t("Save")}</text>
        <g transform="translate(276 231) scale(0.8)"><path d="M-7-7 7 7M7-7-7 7" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.788854381999832" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="293" y="237" fontSize="16" fill="var(--fig-muted, #b4c8de)" fontWeight="bold">{t("Excluded")}</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-10-7H10V8H-10zM-6-2h4v4h-4zM-7 5h6M2-2h5M2 2h4" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Only Billing clicks count"),
    note: t("The tag now points to page 42."),
  },
  "salesforce-knowledge": {
    title: t("Help on the Reports Page"),
    caption: t("On this sample Reports page, the Resource Center suggests how to schedule a weekly report. Readers can follow article links and use the back arrow to retrace their steps."),
    description: t("Illustrative Reports page with the Knowledge Base open inside the Resource Center. A search field sits above three suggested articles about exporting, scheduling and filtering reports."),
    label: t("Salesforce Knowledge"),
    labelWidth: 256,
    icon: <g transform="translate(108 34) scale(1)"><path d="M-10-8q6-2 10 1 4-3 10-1V7q-6-2-10 1-4-3-10-1zM0-7V8" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <rect x="16" y="66" width="388" height="198" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <circle cx="32" cy="80" r="3.3" fill="#6049ab" stroke="none" strokeWidth="1"/>
        <circle cx="44" cy="80" r="3.3" fill="#89b9ff" stroke="none" strokeWidth="1"/>
        <circle cx="56" cy="80" r="3.3" fill="var(--fig-violet, #c0b0ff)" stroke="none" strokeWidth="1"/>
        <rect x="79" y="71" width="281" height="18" rx="5" fill="var(--fig-inset, #0c1929)" stroke="none" strokeWidth="1"/>
        <text x="134" y="85" fontSize="13" fill="var(--fig-muted, #b4c8de)">workspace.example/reports</text>
        <path d="M16 95h388" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M29 111h13M29 116h13M29 121h13" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="49" y="122" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Reports")}</text>
        <rect x="27" y="136" width="108" height="78" rx="6" fill="var(--fig-inset, #0c1929)" stroke="var(--fig-rule, #354863)" strokeWidth="1"/>
        <text x="36" y="155" fontSize="14" fill="var(--fig-muted, #b4c8de)">{t("Activity")}</text>
        <text x="36" y="175" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("1,284")}</text>
        <path d="M36 201 51 190 67 196 85 180 98 189 121 177V205H36Z" fill="var(--fig-area, #14404c)" stroke="none" strokeWidth="0" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M36 201 51 190 67 196 85 180 98 189 121 177" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="85" cy="180" r="2.5" fill="var(--fig-aqua, #67e3da)" stroke="none" strokeWidth="1"/>
        <circle cx="121" cy="177" r="2.5" fill="var(--fig-aqua, #67e3da)" stroke="none" strokeWidth="1"/>
        <text x="29" y="242" fontSize="15" fill="var(--fig-muted, #b4c8de)">{t("Exports")}</text>
        <path d="M111 234l5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="144" y="103" width="249" height="152" rx="7" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.55"/>
        <path d="M145 132h247" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M370 113l10 10m0-10-10 10" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M165 112l-6 6 6 6m-6-6h13" fill="none" stroke="var(--fig-ink, #f3f7ff)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="268" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Knowledge Base")}</text>
        <rect x="155" y="139" width="227" height="27" rx="5" fill="var(--fig-inset, #0c1929)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(171 152) scale(0.65)"><path d="M-9-2a7 7 0 1 1 14 0 7 7 0 1 1-14 0M3 3l7 7" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.9845557534273353" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="187" y="158" fontSize="15" fill="var(--fig-muted, #b4c8de)">{t("How can we help?")}</text>
        <text x="156" y="184" fontSize="14" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Top suggestions")}</text>
        <text x="156" y="204" fontSize="14" fill="var(--fig-muted, #b4c8de)">1.</text>
        <text x="175" y="204" fontSize="15" fill="var(--fig-link, #95cbff)">{t("Export a report as CSV")}</text>
        <text x="156" y="224" fontSize="14" fill="var(--fig-muted, #b4c8de)">2.</text>
        <text x="175" y="224" fontSize="15" fill="var(--fig-link, #95cbff)">{t("Schedule a weekly report")}</text>
        <text x="156" y="244" fontSize="14" fill="var(--fig-muted, #b4c8de)">3.</text>
        <text x="175" y="244" fontSize="15" fill="var(--fig-link, #95cbff)">{t("Change the date range")}</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-9-2a7 7 0 1 1 14 0 7 7 0 1 1-14 0M3 3l7 7" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Articles match the page"),
    note: t("The report stays open in the app."),
  },
  "salesforce-embedded-chat": {
    title: t("Chat After a Page Refresh"),
    caption: t("In this example, the reader can still see the reply about Monday reports after a refresh. When CXone restored a conversation, I kept the new chat form from covering it."),
    description: t("An illustrative conversation about a weekly report has reopened after a refresh. The user sees the existing thread instead of a second chat form."),
    label: t("Support Chat Integrations"),
    labelWidth: 282,
    icon: <g transform="translate(95 34) scale(1)"><path d="M-10-8H10V5H0l-6 5V5h-4zM-5-3H5M-5 1h6" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <rect x="16" y="66" width="388" height="198" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <circle cx="32" cy="80" r="3.3" fill="#6049ab" stroke="none" strokeWidth="1"/>
        <circle cx="44" cy="80" r="3.3" fill="#89b9ff" stroke="none" strokeWidth="1"/>
        <circle cx="56" cy="80" r="3.3" fill="var(--fig-violet, #c0b0ff)" stroke="none" strokeWidth="1"/>
        <rect x="79" y="71" width="281" height="18" rx="5" fill="var(--fig-inset, #0c1929)" stroke="none" strokeWidth="1"/>
        <text x="134" y="85" fontSize="13" fill="var(--fig-muted, #b4c8de)">workspace.example/reports</text>
        <path d="M16 95h388" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M29 111h13M29 116h13M29 121h13" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <text x="49" y="122" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Reports")}</text>
        <rect x="27" y="136" width="108" height="78" rx="6" fill="var(--fig-inset, #0c1929)" stroke="var(--fig-rule, #354863)" strokeWidth="1"/>
        <text x="36" y="155" fontSize="14" fill="var(--fig-muted, #b4c8de)">{t("Activity")}</text>
        <text x="36" y="175" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("1,284")}</text>
        <path d="M36 201 51 190 67 196 85 180 98 189 121 177V205H36Z" fill="var(--fig-area, #14404c)" stroke="none" strokeWidth="0" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M36 201 51 190 67 196 85 180 98 189 121 177" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="85" cy="180" r="2.5" fill="var(--fig-aqua, #67e3da)" stroke="none" strokeWidth="1"/>
        <circle cx="121" cy="177" r="2.5" fill="var(--fig-aqua, #67e3da)" stroke="none" strokeWidth="1"/>
        <text x="29" y="242" fontSize="15" fill="var(--fig-muted, #b4c8de)">{t("Exports")}</text>
        <path d="M111 234l5 5 5-5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="144" y="103" width="249" height="152" rx="7" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.55"/>
        <path d="M145 132h247" fill="none" stroke="var(--fig-rule, #354863)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M370 113l10 10m0-10-10 10" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="160" cy="118" r="5" fill="var(--fig-aqua, #67e3da)" stroke="none" strokeWidth="1"/>
        <text x="174" y="124" fontSize="16" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Support chat")}</text>
        <path d="M345 122h11" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
        <rect x="176" y="138" width="207" height="36" rx="7" fill="#1b4d7d" stroke="none" strokeWidth="1"/>
        <text x="186" y="153" fontSize="15" fill="#fafcff">{t("Can I email a report")}</text>
        <text x="186" y="169" fontSize="15" fill="#fafcff">{t("every Monday?")}</text>
        <rect x="154" y="179" width="210" height="36" rx="7" fill="var(--fig-subtle, #203650)" stroke="none" strokeWidth="1"/>
        <text x="164" y="194" fontSize="15" fill="var(--fig-ink, #f3f7ff)">{t("Yes. In Schedule, select")}</text>
        <text x="164" y="210" fontSize="15" fill="var(--fig-ink, #f3f7ff)">{t("Weekly, then Monday.")}</text>
        <rect x="154" y="222" width="228" height="26" rx="5" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <text x="164" y="240" fontSize="14" fill="var(--fig-muted, #b4c8de)">{t("Type a message")}</text>
        <path d="M356 228l17 7-17 7 3-7zm3 7h11" fill="none" stroke="var(--fig-link, #95cbff)" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round"/>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-9-2a9 9 0 1 1 1 7M-9-8v6h6M0-5v6l4 2" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Conversation restored"),
    note: t("The reply survives a page refresh."),
  },
  "visitor-id-remapping": {
    title: t("One Example of a Many-to-One Merge"),
    caption: null,
    description: t("Illustrative IDs 101, 102 and 103 map to one new visitor ID, 204. The university confirmed the migration, which included 44 many-to-one cases."),
    label: t("Visitor ID Remapping"),
    labelWidth: 244,
    icon: <g transform="translate(114 34) scale(1)"><path d="M-10-7H10V8H-10zM-6-2h4v4h-4zM-7 5h6M2-2h5M2 2h4" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <text x="100" y="87" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Old visitor IDs")}</text>
        <text x="322" y="87" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("New visitor ID")}</text>
        <rect x="22" y="98" width="154" height="42" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(48 119) scale(0.9)"><path d="M-4-5a4 4 0 1 1 8 0 4 4 0 1 1-8 0M-8 9V7a8 6 0 0 1 16 0v2z" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6865480854231358" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="79" y="125" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("ID 101")}</text>
        <rect x="22" y="154" width="154" height="42" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(48 175) scale(0.9)"><path d="M-4-5a4 4 0 1 1 8 0 4 4 0 1 1-8 0M-8 9V7a8 6 0 0 1 16 0v2z" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6865480854231358" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="79" y="181" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("ID 102")}</text>
        <rect x="22" y="210" width="154" height="42" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <g transform="translate(48 231) scale(0.9)"><path d="M-4-5a4 4 0 1 1 8 0 4 4 0 1 1-8 0M-8 9V7a8 6 0 0 1 16 0v2z" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.6865480854231358" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="79" y="237" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("ID 103")}</text>
        <path d="M176 119h19q12 0 12 12v88q0 12-12 12h-19M176 175h31" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M207 175h31m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="207" cy="175" r="4" fill="#6049ab" stroke="none" strokeWidth="1"/>
        <rect x="244" y="99" width="154" height="152" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.6"/>
        <circle cx="321" cy="144" r="26" fill="var(--fig-tint, #30274c)" stroke="none" strokeWidth="1"/>
        <g transform="translate(321 144) scale(1.5)"><path d="M-4-5a4 4 0 1 1 8 0 4 4 0 1 1-8 0M-8 9V7a8 6 0 0 1 16 0v2z" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.3063945294843617" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="321" y="198" fontSize="19" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("ID 204")}</text>
        <text x="321" y="226" fontSize="16" fill="var(--fig-violet, #c0b0ff)" fontWeight="bold" textAnchor="middle">{t("One visitor")}</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-10-7h4q4 0 4 4v6q0 4-4 4h-4M-10 0H10M5-5l5 5-5 5" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("44 many-to-one cases"),
    note: t("The university confirmed the results."),
  },
  "android-compliance": {
    title: t("Seven Revisions to Acceptance"),
    caption: null,
    description: t("The device manufacturer reviewed the Android SDK dependencies. The compliance package went through seven revisions before acceptance."),
    label: t("Android SDK Review"),
    labelWidth: 238,
    icon: <g transform="translate(117 34) scale(1)"><path d="M-10 0a10 10 0 1 0 20 0 10 10 0 1 0-20 0M-5 0l3 3 7-7" fill="none" stroke="#83f0e7" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></g>,
    body: (
      <>
        <rect x="16" y="69" width="172" height="93" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x="232" y="69" width="172" height="93" rx="9" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <path d="M195 116h29m-5-5 5 5-5 5" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"/>
        <g transform="translate(102 100) scale(1.36)"><path d="M0-10l10 5V5L0 10l-10-5V-5zM-10-5 0 0l10-5M0 0v10M-5-7.5 5-2.5V1" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.3719886811400706" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="102" y="143" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Dependencies")}</text>
        <g transform="translate(318 100) scale(1.35)"><path d="M-8-10H2l6 6v14H-8zM2-10v6h6M-4 0h8M-4 5h6" fill="none" stroke="var(--fig-aqua, #67e3da)" strokeWidth="1.3770607453181927" strokeLinejoin="round" strokeLinecap="round"/></g>
        <text x="318" y="143" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">{t("Review package")}</text>
        <text x="24" y="193" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{t("Package revisions")}</text>
        <path d="M46 230h328" fill="none" stroke="var(--fig-muted, #b4c8de)" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="45" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="45" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">1</text>
        <circle cx="100" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="100" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">2</text>
        <circle cx="155" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="155" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">3</text>
        <circle cx="210" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="210" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">4</text>
        <circle cx="265" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="265" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">5</text>
        <circle cx="320" cy="230" r="18" fill="var(--fig-panel, #14243a)" stroke="var(--fig-edge, #38506b)" strokeWidth="1.6"/>
        <text x="320" y="236" fontSize="17" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold" textAnchor="middle">6</text>
        <circle cx="375" cy="230" r="18" fill="#6049ab" stroke="#6049ab" strokeWidth="1.6"/>
        <text x="375" y="236" fontSize="17" fill="#fafcff" fontWeight="bold" textAnchor="middle">7</text>
      </>
    ),
    resultIcon: <g transform="translate(46 309) scale(1.28)"><path d="M-10 0a10 10 0 1 0 20 0 10 10 0 1 0-20 0M-5 0l3 3 7-7" fill="none" stroke="var(--fig-violet, #c0b0ff)" strokeWidth="1.4142135623730951" strokeLinejoin="round" strokeLinecap="round"/></g>,
    result: t("Package accepted"),
    note: t("The manufacturer approved revision 7."),
  },
  };
}

export function ProjectFigure({ slug, detail, locale }: { slug: string; detail?: string; locale: Locale }) {
  const t = translator(locale);
  const figure = diagrams(t)[slug];
  if (!figure) return null;
  const labelX = (420 - figure.labelWidth) / 2;
  const ribbonId = slug + "-ribbon";
  const titleId = slug + "-title";
  const descId = slug + "-desc";

  return (
    <figure className="flow-plate">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 420 356"
        width="840"
        height="712"
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        fontFamily="Arial, sans-serif"
      >
        <title id={titleId}>{figure.title}</title>
        <desc id={descId}>{figure.description}</desc>
        <defs>
          <linearGradient id={ribbonId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0" stopColor="#085564"/>
            <stop offset=".48" stopColor="#183660"/>
            <stop offset=".83" stopColor="#352051"/>
            <stop offset="1" stopColor="#252447"/>
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="418" height="354" rx="13" fill="var(--fig-canvas, #0d1829)" stroke="var(--fig-edge, #38506b)" strokeWidth="1"/>
        <rect x={labelX} y="16" width={figure.labelWidth} height="37" rx="8" fill={"url(#" + ribbonId + ")"} stroke="none" strokeWidth="1"/>
        {figure.icon}
        <text x={labelX + 46} y="40" fontSize="18" fill="#ffffff" fontWeight="bold">{figure.label}</text>
        {figure.body}
        <rect x="16" y="276" width="388" height="65" rx="8" fill="var(--fig-result, #211f3c)" stroke="none" strokeWidth="1"/>
        {figure.resultIcon}
        <text x="74" y="302" fontSize="18" fill="var(--fig-ink, #f3f7ff)" fontWeight="bold">{figure.result}</text>
        <text x="74" y="324" fontSize="16" fill="var(--fig-ink, #f3f7ff)">{figure.note}</text>
      </svg>
      <figcaption><strong>{figure.title}</strong>{figure.caption ?? (detail && t(detail))}</figcaption>
    </figure>
  );
}
