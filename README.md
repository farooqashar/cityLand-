# City Land

A small Next.js app that shows quality-of-life category scores for the San Francisco Bay Area, using data from the Teleport urban areas API.

Live site: https://city-land-farooqashar.vercel.app/

## Features

- Landing page with a button into the main view
- Category list (`/cityMain`) loaded client-side from `https://api.teleport.org/api/urban_areas/slug:san-francisco-bay-area/scores/`
- Clicking a category shows its score out of 10

Note: the Teleport API used by the app may no longer be available, in which case the category list will be empty.

## Tech stack

- Next.js 16 (pages router)
- React 19 (hooks)
- MUI (`@mui/material`)
- axios
- CSS modules (`pages/app.module.css`)

## Running locally

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

Requires Node.js 24 (set in `package.json` under `engines`).

## Project structure

```
pages/
  _app.jsx          # MUI theme
  index.jsx         # landing page
  cityMain.jsx      # fetches and lists score categories
  citySelected.jsx  # shows the selected category's score
  app.module.css    # shared styles
public/             # favicon and static assets
```
