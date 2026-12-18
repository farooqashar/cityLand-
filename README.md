# City Land

A small Next.js app that shows quality-of-life category scores for the San Francisco Bay Area, using data from the Teleport urban areas API.

Live site: https://city-land-farooqashar.vercel.app/

## Features

- Landing page with a button into the main view
- Category list (`/cityMain`) loaded client-side from `https://api.teleport.org/api/urban_areas/slug:san-francisco-bay-area/scores/`
- Clicking a category shows its score out of 10

Note: the Teleport API used by the app may no longer be available, in which case the category list will be empty.

## Tech stack

- Next.js 10
- React 17 (hooks)
- Material-UI v4 (`@material-ui/core`)
- axios
- CSS modules (`pages/app.module.css`)

## Running locally

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

The dependencies are pinned to 2021-era versions (Next.js 10, React 17), so an older Node.js release may be needed.

## Project structure

```
pages/
  index.jsx         # landing page
  cityMain.jsx      # fetches and lists score categories
  citySelected.jsx  # shows the selected category's score
  app.module.css    # shared styles
public/             # favicon and static assets
```
