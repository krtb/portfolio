export const resume = {
  "name": "Kurt Bauer",
  "headline": "Senior Customer Engineer",
  "location": "Brooklyn, NY",
  "email": "elkrtb@pm.me",
  "linkedin": "linkedin.com/in/kurt-bauer",
  "github": "github.com/krtb",
  "summary": "I build tools for customer engineers at Pendo and help enterprise teams evaluate churn and expansion models. I’ve traced unexpected scores to stale data and incorrect labels. In my own projects, I test whether AI agents have enough evidence to report success. AI assistants draft much of the SQL and Python I use. I review and run the code.",
  "jobs": [
    {
      "company": "Pendo",
      "roles": [
        {
          "title": "Senior Customer Engineer",
          "dates": "July 2026 to Present",
          "bullets": [
            "Built a repository for the Predict customer engineering team around Python query generators written by two colleagues. Added YAML model specifications, a SQL catalog generator and golden-file tests. Wrote the team’s four-stage model delivery process.",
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
            "Developed the customer delivery roadmap for Pendo Data Sync. Mapped reporting needs to the export schema and advised engineers when to reload a full day of events and when to replace only the matches for a single page or feature.",
            "Integrated Salesforce Knowledge search and article reading into the Pendo Resource Center. Coordinated Salesforce access and investigated production issues using browser requests and middleware logs.",
            "Adapted a NiCE CXone chat integration pattern for Salesforce Enhanced Chat. Reproduced a bug that left users without a way back to the help panel after minimizing chat and verified the fix in the browser.",
            "Led a financial services customer’s migration from a competing platform. Reverse-engineered more than 140 undocumented workflow steps and reduced the process to 14.",
            "Remapped visitor IDs for a large online university, including 44 many-to-one merges. The university confirmed the result.",
            "Took Pendo’s Android SDK through a device manufacturer’s open-source compliance review. The manufacturer accepted the package after seven revisions.",
            "Managed concurrent customer projects and wrote the statement-of-work templates used to scope new ones."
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
      "title": "Personal Portfolio",
      "url": "https://kurtbauer.org",
      "description": "Built the site with React, Next.js, TypeScript and Tailwind CSS. Added keyboard focus styles and a print layout that shows full contact links."
    }
  ]
} as const;
