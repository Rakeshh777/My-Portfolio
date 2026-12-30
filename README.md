# Rakesh Bhambhani: Portfolio

My personal portfolio, live at [rakeshb.netlify.app](https://rakeshb.netlify.app/).

Built with React 19, TypeScript, Vite, Tailwind CSS, Motion and Three.js.

## Run locally

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

The site opens at http://localhost:3001.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks types |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |

## Where things are

- `src/pages`: one file per section (Home, About, Experience, Skills, Projects, Contact)
- `src/components`: shared pieces, such as the header, starfield and Mission Stats
- `public/Rakesh-CV.pdf`: the resume behind the Resume button
- `public/og-image.jpg`: the picture shown when the link is shared

The contact form uses Netlify Forms, so messages are only delivered from the deployed site.
