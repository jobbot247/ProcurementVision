# Procurement Vision migration build

Vite + React + Tailwind rebuild based on the uploaded WordPress export and page screenshots.

## Run

```bash
npm install
npm run dev
```

## Notes

- Routes match the original page structure: `/`, `/about`, `/services`, `/projects`, `/blogs`, `/contacts`
- Blog posts are stored locally in `src/content/posts.js`
- Site content and links are in `src/data/site.js`
- A few image URLs still point at the legacy WordPress upload paths because the source image files were not uploaded here. Replace those with local files in `public/images/` when ready.