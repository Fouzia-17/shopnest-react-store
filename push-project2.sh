#!/usr/bin/env bash
# Run inside the react-storefront folder:  bash push-project2.sh
set -e
git init -q -b main
c() { git add $1; git commit -q -m "$2"; echo "✓ $2"; }
c ".gitignore package.json" "Initial commit: add package.json and .gitignore"
c "vite.config.js index.html" "Configure Vite and add HTML entry point"
c "src/index.css" "Add global responsive styles"
c "src/main.jsx src/App.jsx" "Set up app entry point and routes"
c "src/hooks" "Add useFetch custom hook with loading and error handling"
c "src/context" "Add CartContext with reducer and localStorage persistence"
c "src/components/Navbar.jsx" "Add Navbar with live cart badge"
c "src/components/Rating.jsx src/components/Loader.jsx src/components/ErrorMessage.jsx" "Add Rating, Loader and ErrorMessage components"
c "src/components/ProductCard.jsx src/components/Filters.jsx" "Add ProductCard and Filters components"
c "src/pages/Home.jsx" "Add Home page with API fetch, category filter, search and sort"
c "src/pages/ProductDetails.jsx" "Add product details page with dynamic route"
c "src/components/CartItem.jsx src/pages/Cart.jsx" "Add Cart page with quantity controls, totals and empty state"
c "src/pages/NotFound.jsx" "Add 404 Not Found page"
c "vercel.json public" "Add SPA rewrite config for deployment"
c "README.md screenshots package-lock.json" "Add README, screenshots folder and lockfile"
echo; echo "Done (15 commits). Now create an EMPTY public repo on github.com, then run:"
echo "  git remote add origin https://github.com/<your-username>/react-storefront.git"
echo "  git push -u origin main"
