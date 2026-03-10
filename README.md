# 🔍 MediaSearch — Image & Video Explorer

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Unsplash](https://img.shields.io/badge/Unsplash_API-000000?style=for-the-badge&logo=unsplash&logoColor=white)
![Pexels](https://img.shields.io/badge/Pexels_API-05A081?style=for-the-badge&logo=pexels&logoColor=white)

![Demo](./demo.gif)

A sleek, dark-themed media explorer built with **React 19**, **Redux Toolkit**, and **Tailwind CSS**. Search millions of high-quality photos via the Unsplash API and videos via the Pexels API, then save your favourites to a personal collection that persists across sessions using `localStorage`.

---

## Features

- **Dual media search** — search both photos (Unsplash) and videos (Pexels) from a single search bar, switching between them with an animated tab selector.
- **Redux-powered state** — all search state (query, active tab, results, loading, error) lives in a global Redux store, keeping components lean and predictable.
- **Persistent collection** — saved items are stored in `localStorage` so your collection survives page refreshes and browser restarts.
- **Toast notifications** — adding, removing, or clearing items triggers real-time dark-themed toast alerts via React Toastify.
- **Lazy-loaded media** — images use `loading="lazy"` and videos auto-play muted previews inline on the card, keeping initial load fast.
- **Responsive grid** — the result and collection grids reflow automatically from 1 → 2 → 3 → 4 columns as the viewport grows.
- **404 page** — unmatched routes render a dedicated Not Found page.
- **Glassmorphism UI** — a cohesive dark design using Tailwind's backdrop blur, gradient overlays, and subtle border-white/10 panels throughout.

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 19 |
| State management | Redux Toolkit + React-Redux |
| Routing | React Router DOM v7 |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| HTTP client | Axios |
| Notifications | React Toastify |
| Photo API | Unsplash |
| Video API | Pexels |

---

## Project Structure

```
src/
├── api/
│   └── mediaApi.js          # Axios calls to Unsplash and Pexels
├── components/
│   ├── Navbar.jsx            # Sticky nav with active-link highlighting
│   ├── SearchBar.jsx         # Controlled input that dispatches setQuery
│   ├── Tabs.jsx              # Photos / Videos tab switcher
│   ├── ResultGrid.jsx        # Fetches data on query/tab change, renders cards
│   ├── ResultCard.jsx        # Single search result with Save button
│   └── CollectionCard.jsx    # Saved item card with Remove button
├── pages/
│   ├── LandingPage.jsx       # Hero with CTA buttons
│   ├── SearchPage.jsx        # Search layout (bar + tabs + grid)
│   ├── CollectionPage.jsx    # Saved items grid with Clear All
│   └── NotFound.jsx          # 404 fallback
├── redux/
│   ├── store.js              # configureStore with search + collection reducers
│   └── features/
│       ├── searchSlice.js    # query, activeTab, results, loading, error
│       └── collectionSlice.js# items array, localStorage sync, toast actions
├── App.jsx                   # Route definitions + ToastContainer
├── main.jsx                  # ReactDOM root + Provider + BrowserRouter
└── index.css                 # Tailwind base styles
```

---

## Getting Started

### Prerequisites

- Node.js v18 or later
- An [Unsplash developer account](https://unsplash.com/developers) for a free API key
- A [Pexels account](https://www.pexels.com/api/) for a free API key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/mediasearch.git
cd mediasearch

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root and add your API keys:

```env
VITE_UNSPLASH_KEY=your_unsplash_access_key_here
VITE_PEXELS_KEY=your_pexels_api_key_here
```

> ⚠️ **Important:** Never commit your `.env` file to version control. It is already listed in `.gitignore`.

### Running the App

```bash
# Development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview the production build locally
npm run preview
```

---

## How It Works

### State Architecture

The app has two Redux slices. The `searchSlice` manages everything related to the current search session — the typed query, which tab is active (photos or videos), the array of results returned from the API, and loading/error flags. The `collectionSlice` manages the user's saved items, and every mutation (add, remove, clear) immediately syncs to `localStorage` so the data outlives the browser session. Toast notifications are also dispatched as Redux actions from this slice, keeping side effects centralised.

### Data Flow

When the user types a query and presses Search, `SearchBar` dispatches `setQuery` to the store. `ResultGrid` listens to `query` and `activeTab` via `useSelector`, and its `useEffect` re-fires whenever either changes. It calls the appropriate API function, normalises the response into a consistent `{ id, type, title, thumbnail, src, preview }` shape, then dispatches `setResults`. Every component below simply reads from the store — no prop-drilling anywhere.

### Collection Persistence

When a user clicks **Save**, `addCollection` is dispatched. The reducer checks for duplicates by `id` before pushing the item, then serialises the updated array to `localStorage`. On the next page load, `collectionSlice` initialises its state by reading directly from `localStorage`, so the collection is instantly restored without any async fetch.

---

## API Reference

Both API functions accept a `query` string and optional `page` and `per_page` parameters.

`fetchPhotos(query, page, per_page)` calls the Unsplash `/search/photos` endpoint using your `VITE_UNSPLASH_KEY` as a `Client-ID` header.

`fetchVideos(query, page, per_page)` calls the Pexels `/videos/search` endpoint using your `VITE_PEXELS_KEY` as an `Authorization` header.

---

## Possible Enhancements

- **Pagination** — the API functions already accept a `page` parameter; wiring up a "Load More" button or infinite scroll would be straightforward.
- **Search history** — store recent queries in `localStorage` and surface them as suggestions below the search bar.
- **Lightbox** — open full-resolution images or videos in an overlay instead of navigating to the external source.
- **Advanced filters** — the Unsplash API supports filters like `orientation=landscape` and `color=red` that could be exposed as UI controls.
- **Collection folders** — allow users to organise saved items into named groups.

---

## License

ISC
