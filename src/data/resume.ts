export const resume = {
  "name": "Kurt Bauer",
  "headline": "Senior Customer Engineer",
  "location": "Brooklyn, NY",
  "email": "elkrtb@pm.me",
  "linkedin": "linkedin.com/in/kurt-bauer",
  "github": "github.com/krtb",
  "summary": "At Pendo, I help enterprise customers evaluate churn and expansion models. AI tools draft much of the SQL and Python I use. I review and run the code and investigate unexpected scores. I previously led customer migrations and delivered JavaScript integrations. Outside work, I designed Agent Outcome Harness to check an AI agent’s claims against simulated shipment records.",
  "jobs": [
    {
      "company": "Pendo",
      "roles": [
        {
          "title": "Senior Customer Engineer",
          "dates": "July 2026 to Present",
          "bullets": [
            "Compare churn predictions with renewals, audit individual labels and test for data leakage. Traced incorrect scores to label definitions and outdated data and worked with engineering on fixes.",
            "Manage predictive models for several customers. Prepare training data and explain results and limitations to executives.",
            "Review and run SQL in Snowflake and AWS Athena to turn usage and account data into training tables.",
            "Built the delivery repository for Predict customer engineering using Python query generators from two colleagues. Added YAML model specifications, a SQL catalog generator and golden-file tests. Wrote the four-stage delivery process the repository follows."
          ]
        },
        {
          "title": "Senior Professional Services Engineer",
          "dates": "August 2023 to June 2026",
          "bullets": [
            "Developed the customer delivery roadmap for Pendo Data Sync. Guided customer teams through discovery, schema planning, export setup and reporting. Advised engineers on handling late data and avoiding duplicate events in their warehouses.",
            "Integrated Salesforce Knowledge search and article reading into the Pendo Resource Center. Coordinated Salesforce access and investigated production issues using browser requests and middleware logs.",
            "Adapted a NICE CXone chat integration pattern for Salesforce Enhanced Chat. Reproduced a bug that left users without a way back to the help panel after minimizing chat and verified the fix in the browser.",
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
      "items": "Python (learning), SQL, JavaScript, TypeScript"
    },
    {
      "label": "AI",
      "items": "Claude Code, agent instructions and skills, AI code review workflows, model evaluation, data leakage testing"
    },
    {
      "label": "Data and cloud",
      "items": "Snowflake, AWS Athena"
    },
    {
      "label": "Tools",
      "items": "Git, Node.js, REST APIs, Salesforce, Pendo"
    }
  ]
} as const;
