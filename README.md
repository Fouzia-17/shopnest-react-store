# 🛍️ ShopEase - React E-Commerce Storefront

A responsive e-commerce front end built with **React**, using the free [Fake Store API](https://fakestoreapi.com) as the data source.
Browse, search, filter and sort products, view details and manage a shopping cart.

🔗 **Live demo:** `PASTE-YOUR-LIVE-LINK-HERE`

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop](screenshots/desktop.png) | ![Mobile](screenshots/mobile.png) |

## Features
- Product listing with image, title, price and star rating (fetched from the API)
- Loading spinner and friendly error message (with retry)
- Product details page (`/product/:id`) with description, category and rating
- Add to cart from cards and the details page
- Cart page: increase / decrease / remove, item totals and **grand total**
- Live cart badge in the navbar
- Routing with React Router: `/`, `/product/:id`, `/cart` and a 404 page
- Category filter (categories endpoint), search by title, sort by price
- Cart persists across refresh (localStorage)
- Empty cart state with a "Continue Shopping" link
- Fully responsive (mobile, tablet, desktop)
- Bonus: custom `useFetch` hook, "Clear cart"

## Tech stack
React 18 (functional components + hooks) · Vite · React Router v6 · Context API + `useReducer` · Plain CSS · Fake Store API

## Setup
```bash
git clone <your-repo-url>
cd react-storefront
npm install
npm run dev        # development server
npm run build      # production build
```

## Folder structure
```
src/
  components/   Navbar, ProductCard, Filters, CartItem, Rating, Loader, ErrorMessage
  pages/        Home, ProductDetails, Cart, NotFound
  context/      CartContext (cart state shared across the app)
  hooks/        useFetch (data fetching with loading/error state)
```

## AI usage note
AI (Claude) was used to help scaffold the project and for debugging.
I reviewed the code and can explain every component, hook and the cart reducer logic.
