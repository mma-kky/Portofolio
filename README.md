# Makki Portofolio

React + Vite, Three.js (hero 3D) and GSAP (motion).

## Edit your content
Everything on the site comes from `src/content.js`. Values set to `null` show as dashed "To be added" blanks,
and empty lists show an empty state. Entries marked `example: true` are layout samples: replace or delete them.
Put images in `public/img/` and refer to them as `img/name.webp`. Replace `public/cv.pdf` with your real CV.

## Run and build
    npm install
    npm run dev      # local preview at http://localhost:5173
    npm run build    # static site in dist/, upload it to Netlify, Vercel, GitHub Pages or any host

## Pages
`#resume` is the resume page, `#project-<slug>` opens a project case study; other links scroll to sections.
