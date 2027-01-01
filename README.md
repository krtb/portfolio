# Kurt Bauer’s portfolio

Why did a support chat disappear after a page refresh? The conversation had come back, but a blank form was covering it.

I built [kurtbauer.org](https://kurtbauer.org) to show how I work through problems like that. Try these examples in your browser. They use sample data.

- [Support chat](https://kurtbauer.org/demos/chat.html) · Send the sample question, then refresh the tab. Does the conversation come back?
- [Data Sync](https://kurtbauer.org/demos/data-sync.html) · Replay the same export and check whether the totals change.
- [Help articles](https://kurtbauer.org/demos/knowledge.html) · Search for “manifest” and follow a link to a related article. Go back to find your search again.

The site is available in [English](https://kurtbauer.org/en), [Spanish](https://kurtbauer.org/es) and [German](https://kurtbauer.org/de). I built it with Next.js, React, TypeScript and Tailwind CSS.

## Run it locally

You’ll need Git, Node.js 20.9 or newer and npm. The build was tested with Node.js 24. The first run needs internet access to download dependencies and fonts.

```sh
git clone https://github.com/krtb/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the address the terminal prints, usually [localhost:3000](http://localhost:3000). Visit `/projects` and try a demo. To switch languages, open `/es/projects` or `/de/projects`. The standalone demos are in English.

Stop the preview with Ctrl+C. To check the production build, run `npm run build` from the same directory.

## Where to make changes

- [Project descriptions](src/data/projects.ts) include the examples and the numbers behind them.
- [Browser demos](public/demos) use plain HTML, CSS and JavaScript.
- [Translations](src/i18n) cover the navigation, project descriptions and longer stories.
- [Resume content](src/data/resume.ts) also appears in the [downloadable PDF](public/Kurt_Bauer_Resume.pdf). When you edit the resume, update the PDF and compare it with the printed page.
