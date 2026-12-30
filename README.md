# Rushikesh Aware: portfolio

React, Vite, TypeScript, Tailwind CSS, GSAP and Lenis.

## Run
Install Node.js 22 or newer, then in this folder:

    npm install
    npm run dev

Open the address it prints (usually http://localhost:5173).

## Edit your content
| What | File |
|---|---|
| Name, email, phone, skills, experience | `src/data/profile.ts` |
| Projects and which six show on Home | `src/data/projects.ts` |
| Photos | `public/images/hero.png`, `about.png` |
| Project screenshots | `public/images/projects/`, then set `image` in `projects.ts` |
| Resume | `public/Rushikesh_Aware_Resume.pdf` |
| Colours | `tailwind.config.js` and `src/styles/index.css` |

## Contact form
Without setup it opens the visitor's email app. To send from the site, copy
`.env.example` to `.env` and add your EmailJS keys. The template receives
`name`, `email` and `message`.

## Deploy
Push to GitHub and import the repo in Vercel or Netlify.
Build command `npm run build`, output folder `dist`.
