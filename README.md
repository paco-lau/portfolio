# pacolau.com

![Paco Lau: Data Science, Design, Photography](app/opengraph-image.png)

My portfolio: data science, design and photography, with a cartoon version of me on nearly every page.

**[www.pacolau.com](https://www.pacolau.com)**

## What's inside

- **Home:** my name, and characters that flip over into my biggest projects as you scroll
- **About:** my background, music, favorite food and places on a map
- **Data** and **Design:** projects pinned to a corkboard, with filters and case studies
- **Photography:** portrait, urban & landscape, and graduation galleries
- **Contact:** a wall calendar that shows my free times and books a meeting

## Built with

- [Next.js 16](https://nextjs.org) (App Router), React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com), with custom animations in `app/globals.css`
- [Framer Motion](https://motion.dev)
- [Cal.com](https://cal.com) for bookings and Spotify embeds for music
- [Vercel](https://vercel.com) for hosting and analytics

## Run it locally

Needs Node.js 20.9 or newer. There are no environment variables to set up.

```bash
git clone https://github.com/paco-lau/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production |
| `npm run start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

## Where things are

```
app/
  page.tsx            Home
  about/  data/  design/  photography/  contact/
  work/<number>/      One page per project
  work/CaseStudy.tsx  Building blocks the case studies share
  components/         Everything else on the pages
  lib/projects.ts     The list of projects
  globals.css         Colors, layout and animations
assets/               Drawings, photos and project images
public/               Files served as they are, like my resume
```
