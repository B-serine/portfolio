# Serine Boutiche: portfolio

Next.js (App Router), React, TypeScript, Tailwind CSS, Motion and Lucide. No database, backend, API keys or environment variables. Fonts are bundled locally.

## Run it locally
Needs Node.js 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build
    npm start          # serve the build

## Deploy to Vercel
1. Push this folder to a new GitHub repository:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/B-serine/<repo-name>.git
       git push -u origin main

2. On vercel.com choose **Add New > Project**, import the repository and press **Deploy**. Keep the default settings.

(Or run `npx vercel` in this folder.)

## Update your content
| What | File |
|---|---|
| Name, intro, about, links, languages, interests, portrait | `src/data/profile.ts` |
| Projects, statuses, featured list (`featuredIds`) | `src/data/projects.ts` |
| Internships | `src/data/experience.ts` |
| Competitions | `src/data/hackathons.ts` |
| Skills | `src/data/skills.ts` |
| Education and certifications | `src/data/certifications.ts` |

Put images in `public/` and reference them from the root, e.g. `public/images/serine.jpg` becomes `"/images/serine.jpg"`.

## Fill these in before sharing
- **Portrait:** `portrait` in `profile.ts` (a monogram shows until then).
- **Each project:** `technologies`, `contribution`, `status`, `github`, `demo`, `images`. Empty fields are hidden or listed as "still to be added". Without a `github` link, the button opens your GitHub profile.
- **Events:** `category`, `year`, `role`, `project`, `photos`. To show a win, set `achievement: "Winner"` **and** `achievementVerified: true`.
- **Certificates:** `year` and `url` where you have them.
- **Logos:** `logo` in `experience.ts`, only with official files you're allowed to use.

The project thumbnails are original illustrations, not screenshots.
