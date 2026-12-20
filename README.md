# Web Programming — Assignment 7

**Student:** Omar Darwish (230408941)

A Vite shop with a catalogue from DummyJSON, product pages, a demo login, a persistent cart and a theme toggle.

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```sh
npm install
npm run dev
```

Open the address printed by Vite. Use `230408941@st.biruni.edu.tr` and `demo123456` to sign in. The product API requires an internet connection. Run `npm run build` to produce the production files in `dist`.

## File organization

```text
src/
  api/         Product requests and simulated login
  hooks/       Fetch lifecycle and local storage hooks
  context/     Authentication reducer and provider
  store/       Zustand cart and storage subscription
  components/  Layout, navigation, product cards and protected route
  pages/       Home, catalogue, detail, cart, login and 404
  App.jsx      Route definitions
  main.jsx     Router and provider setup
  style.css    Layout and theme colors
```

## Reasoning

### 1. State choices

The signed-in user lives in Context so navigation and the cart route can read it. Cart items live in Zustand because several components update or read them. Filters live in the URL for sharing, product data lives in each fetch hook instance, and the theme lives in local storage through a hook so it survives reloads.

### 2. Context versus store

The user changes only when signing in or out, so a Context reducer is simple to follow. Cart updates can be frequent; Zustand selectors let the navigation subscribe just to the count and a card just to the add action. Putting the cart in a single Context value would cause consumers of that value to render when it changes, while a store for the user would add machinery for a small, infrequent update.

### 3. Custom hooks

Both pages use the same reducer and request lifecycle for loading, success, failure and cancellation. Each hook call has its own state and request, so the list and detail do not share cached data.

### 4. Route parameters

The `id` returned by `useParams` is a string. The detail page passes it to the API as part of the URL and converts it to a number when building the next product link.

### 5. Protected routes

The route guard only controls what the browser displays, and client code can be changed by a visitor. Real protection requires a server that authenticates users and checks authorization on every protected request.

### 6. Deep links

A plain static server may look for a file at `/products/3` and return 404 when it does not exist. Vite serves the app entry for client routes during development, after which the router reads the URL. A production host needs an SPA fallback to `index.html` for routes that are not real files.

## Self-study

- [React Router search parameters](https://reactrouter.com/api/hooks/useSearchParams): setting parameters navigates, and the returned object is mutable. The catalogue copies it into a new `URLSearchParams`, changes one key and preserves the others.
- [Zustand store API](https://zustand.docs.pmnd.rs/reference/apis/create-store): subscriptions receive state changes outside React. The cart subscription saves changed items, and initialization checks parsed storage values before accepting them.
- [React local storage hook pattern](https://react.dev/reference/react/useState): a lazy initializer reads storage once per mount. The hook writes changes in an effect, and CSS variables on the layout provide the two color themes.

## Challenges

The route for the catalogue needs an index child so the detail page does not appear below the entire list. Requests also need cancellation when the ID changes, otherwise an older response can replace the newer product. Restoring the full return URL after login preserves any query string and fragment.

