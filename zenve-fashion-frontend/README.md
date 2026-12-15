# Fashion Shop Frontend

React + Tailwind CSS frontend for the fashion e-commerce website.

## Tech stack

- React (Vite)
- Tailwind CSS
- React Router
- Axios
- Swiper (carousel)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173

## Environment variables

Create a `.env` file in the project root. Use `.env.example` as a template.

| Variable | Description |
| --- | --- |
| VITE_USE_MOCK | `true` uses mock data, `false` calls the real backend. Mock is used when the variable is missing. |
| VITE_API_BASE_URL | Backend base URL, for example http://localhost:8080/api |

Restart the dev server after changing `.env`.

The backend URL is read only from `VITE_API_BASE_URL` in `src/api/httpClient.js`. Do not hardcode URLs anywhere else.

## Folder structure

```
src/
  api/
    contracts/     API endpoints, allowed values and query builders
    mock/          Mock backend used when VITE_USE_MOCK is not false
    httpClient.js  Axios instance, the only place that reads the base URL
    productApi.js  Product API functions used by hooks
  components/
    common/        Shared components (pagination, section heading)
    filters/       Audience, category and sort filters
    home/          Home page sections
    product/       Product card, grid, skeleton and carousel
  data/            Static content and filter options
  hooks/           Data fetching hooks
  pages/           Route level pages
  utils/           Helper functions
docs/
  API_CONTRACT.md  API contract for the backend team
```

## Layers

1. `pages` and `components` render the UI only.
2. `hooks` hold state and data fetching logic.
3. `api` makes the HTTP calls.
4. `api/contracts` defines what the backend must provide.
5. `api/mock` replaces the backend during development.

UI code never calls Axios directly.

## Routes

| Path | Page |
| --- | --- |
| / | Home |
| /shop | Shop with filters and pagination |
| /shop?audience=people | Shop filtered by audience (people, pets, twin) |

## Adding a new API

1. Add the endpoint and query builder in `src/api/contracts/`.
2. Add the mock logic in `src/api/mock/`.
3. Add the function in `src/api/` that switches between mock and real call.
4. Document it in `docs/API_CONTRACT.md`.
5. Use it from a hook in `src/hooks/`.

## Backend integration

See `docs/API_CONTRACT.md` for endpoints, query parameters and response format.