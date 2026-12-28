export const resume = {
  "name": "Kurt Bauer",
  "headline": "Senior Customer Engineer",
  "location": "Brooklyn, NY",
  "email": "elkrtb@pm.me",
  "linkedin": "linkedin.com/in/kurt-bauer",
  "github": "github.com/krtb",
  "summary": "At Pendo I help enterprise customers evaluate churn and expansion models. AI tools draft much of the SQL and Python behind those models. I direct the work, review the code and run it. Before joining the Predict team, I built integrations and ran large data migrations.",
  "jobs": [
    {
      "company": "Pendo",
      "roles": [
        {
          "title": "Senior Customer Engineer",
          "dates": "July 2026 to Present",
          "bullets": [
            "Compare churn predictions with renewals, audit individual labels and test for data leakage. Traced incorrect scores to label definitions and outdated data and worked with engineering on fixes.",
            "Manage predictive models for several Pendo customers. Prepare training data and explain results and limitations to executives.",
            "Set up Git hooks that require a separate AI reviewer to approve each change before a commit.",
            "Review and run SQL in Snowflake and AWS Athena to turn usage and account data into training tables.",
            "Built the delivery repository for Predict customer engineering. Used Python query generators from two colleagues and added YAML model specs, a SQL catalog generator and golden-file tests. Wrote the four-stage delivery method it follows."
          ]
        },
        {
          "title": "Senior Professional Services Engineer",
          "dates": "August 2023 to June 2026",
          "bullets": [
            "Led a financial services customer's migration from a competitor. Reverse-engineered more than 140 undocumented workflow steps and reduced them to 14.",
            "Remapped visitor IDs for a large online university, including 44 many-to-one merges. The customer confirmed the result.",
            "Took over as the sole U.S. professional services engineer for Pendo Data Sync. Wrote Python and JavaScript to run bulk data exports through Pendo's REST APIs, developed a four-phase training process that the team adopted and ran 25 training sessions for one health system.",
            "Took the Pendo Android SDK through a device manufacturer's open-source compliance review. The package covered 48 dependencies and was accepted after seven revisions.",
            "Built a Salesforce Knowledge integration and delivered a separate NICE CXone chat integration in the Pendo Resource Center.",
            "Managed concurrent customer projects and wrote the statement-of-work templates used to scope new ones."
          ]
        },
        {
          "title": "Professional Services Engineer",
          "dates": "November 2021 to August 2023",
          "bullets": [
            "Built a Salesforce Embedded Chat integration over several engagements for one enterprise customer, using JavaScript to pass metadata before chats and MutationObserver to track changes in the chat interface. Later chat integrations were adapted from it.",
            "Built customer integrations on Pendo's product in JavaScript, CSS and HTML5."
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
            "Built and optimized JavaScript, HTML and CSS features for video encoding and streaming, and developed iOS and Android integrations through the mobile SDK."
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
            "Developed the E! News app in React Native with the NBC product team, and debugged Android operating system issues in Android Studio."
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
      "detail": "Bachelor of Arts, English Literature, 2012 to 2015"
    }
  ],
  "skills": [
    {
      "label": "Languages",
      "items": "Python (learning), SQL, JavaScript, TypeScript"
    },
    {
      "label": "AI",
      "items": "Claude Code, agent instructions and skills, reviewer agent workflows, model evaluation, leakage testing"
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
