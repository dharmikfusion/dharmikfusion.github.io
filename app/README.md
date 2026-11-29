# Dharmik Fusion Cultural Club website (React source)

The live site at https://dharmikfusion.org is built from this folder.

- `src/pages/` – one file per page: Home, Diwali 2026, Gallery, Videos, Sponsors, Contact
- `src/data/photos.js` – gallery photo lists (2026 and 2023)
- `src/data/sponsors.js` – sponsors, sponsor tiers, the programme and the contact email
- Photos, logos and videos live in `/images` and `/videos` at the repository root

## Update the site
    cd app
    npm install
    npm run build

`npm run build` writes the finished site to the repository root (index.html, assets/,
and a folder per page). Commit and push, and GitHub Pages publishes it within a minute.

Rule: every photo of children must have faces blurred before it is added.
