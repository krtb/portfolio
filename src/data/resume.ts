export const resume = {
  "name": "Kurt Bauer",
  "headline": "Senior Customer Engineer",
  "location": "Brooklyn, NY",
  "email": "elkrtb@pm.me",
  "linkedin": "linkedin.com/in/kurt-bauer",
  "github": "github.com/krtb",
  "summary": "I’ve built JavaScript integrations for support chat and knowledge bases, contributed to migration tools and led data export projects. At Pendo I now help customers evaluate churn and expansion models and build tools to test the SQL behind them. AI assistants draft much of the SQL and Python I review and run.",
  "jobs": [
    {
      "company": "Pendo",
      "roles": [
        {
          "title": "Senior Customer Engineer",
          "dates": "July 2026 to Present",
          "bullets": [
            "Built a repository for the Predict customer engineering team around Python query generators written by two colleagues. Added YAML model specifications, a SQL catalog generator and golden-file tests. Documented the team’s four-stage model delivery process.",
            "Compare churn predictions with actual renewals, audit labels and test for data leakage. Work with engineers to correct data and labeling errors.",
            "Advised a bank’s AI and infrastructure engineers in Spanish during presales. Compared Pendo MCP for looking up a caller’s recent app activity with daily Data Sync exports for analysis in AWS.",
            "Evaluated an expansion model by checking how many accounts that increased their spending ranked in the top two score tiers.",
            "Review and run SQL in Snowflake and Amazon Athena to prepare training tables from usage and account data. Explain model results and limitations to executives."
          ]
        },
        {
          "title": "Senior Professional Services Engineer",
          "dates": "August 2023 to June 2026",
          "bullets": [
            "Led technical discovery for chat and knowledge base integrations. Defined how systems would identify a user, who would maintain each service and what vendors needed to demonstrate before acceptance testing.",
            "Integrated NiCE CXone, Salesforce Enhanced Chat and an AI support widget. Fixed a session recovery bug that hid an active conversation after a page refresh.",
            "Integrated knowledge base search and an article reader into the Pendo Resource Center. Traced missing suggestions to a row limit in the Salesforce Knowledge integration and verified the fix in production.",
            "Estimated migration effort by comparing a customer’s inventory with a structured export. Used a script to count guide steps and identified content that needed to be rebuilt by hand.",
            "Migrated visitor identities, including cases where several old IDs mapped to one new ID. The customer confirmed the merges.",
            "Led Pendo Data Sync engagements. Mapped reports to export tables and advised data engineers when to reload a day’s events and when to replace just the matches for a single page or feature.",
            "Took Pendo’s Android SDK through a device manufacturer’s open-source compliance review. The manufacturer accepted the package after seven revisions."
          ]
        },
        {
          "title": "Professional Services Engineer",
          "dates": "November 2021 to August 2023",
          "bullets": [
            "Contributed to the Vue.js interface and added API routes to the Node.js and Express server for an internal tool used for bulk updates and customer migrations.",
            "Built customer integrations for Pendo using JavaScript, CSS, HTML5 and third-party APIs."
          ]
        }
      ]
    },
    {
      "company": "JW Player",
      "roles": [
        {
          "title": "Technical Support Engineer",
          "dates": "May 2020 to October 2021",
          "bullets": [
            "Helped customers troubleshoot video streaming and ad delivery issues during live events, including soccer matches.",
            "Improved internal scripts and organized reusable code snippets in the support team’s GitHub repository."
          ]
        }
      ]
    },
    {
      "company": "EachScape",
      "roles": [
        {
          "title": "Junior Android Engineer",
          "dates": "February 2019 to April 2020",
          "bullets": [
            "Worked with NBC’s product team on the E! News app in React Native and debugged Android operating system issues in Android Studio."
          ]
        }
      ]
    }
  ],
  "education": [
    {
      "school": "Flatiron School",
      "detail": "Software Engineering, 2018"
    },
    {
      "school": "University of Florida",
      "detail": "Bachelor of Arts in English Literature, minor in Linguistics, 2012 to 2015"
    }
  ],
  "skills": [
    {
      "label": "Languages",
      "items": "JavaScript, TypeScript, SQL, Python"
    },
    {
      "label": "Frontend",
      "items": "Vue.js, React, Next.js, HTML, CSS, Tailwind CSS"
    },
    {
      "label": "Backend and APIs",
      "items": "Node.js, Express, REST APIs"
    },
    {
      "label": "Data",
      "items": "Snowflake, Amazon Athena, SQLite"
    },
    {
      "label": "Model Evaluation",
      "items": "Churn and expansion models, label audits, data leakage tests"
    },
    {
      "label": "Agent Evaluation",
      "items": "Scenario replay, retry and timeout tests, duplicate detection"
    },
    {
      "label": "AI Tools",
      "items": "OpenAI Codex, ChatGPT, Claude Code, Gemini, Ollama"
    },
    {
      "label": "Developer Tools",
      "items": "Git, GitHub, Playwright, cmux, Ghostty"
    },
    {
      "label": "Platforms",
      "items": "Salesforce, Pendo, Vercel"
    }
  ],
  "projects": [
    {
      "title": "Agent Outcome Harness",
      "url": "https://github.com/krtb/agent-outcome-harness",
      "description": "Designed a Python and SQLite simulation to check shipment confirmations. Across nine replayed scenarios, a final check caught the one false confirmation caused by a delayed duplicate."
    },
    {
      "title": "Report Integrity Toolkit",
      "url": "https://github.com/krtb/report-integrity-toolkit",
      "description": "This AI-assisted Python and SQLite project reconciles 1,347 synthetic export rows to 1,200 active users. It flags mismatched IDs even when totals agree and traces scores across nine fictional accounts."
    }
  ]
} as const;
