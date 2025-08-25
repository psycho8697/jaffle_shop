# ShopEasy - Static E-commerce Demo

A lightweight static e-commerce website with product listing, client-side cart, and a mock checkout flow.

## Features
- Product grid with search, category filter, and sorting
- Client-side cart stored in localStorage
- Cart page with quantity updates and totals
- Checkout form with simple validation
- Success page showing last order summary
- Responsive, modern UI

## Project Structure
```
ecommerce/
  index.html
  products.html
  cart.html
  checkout.html
  success.html
  css/
    styles.css
  js/
    components/
      layout.js
    data/
      products.js
    lib/
      cart.js
    pages/
      home.js
      products.js
      cart.js
      checkout.js
      success.js
  assets/
    img/
```

## Run locally
Use any static file server from the `ecommerce` folder. Examples:

- Python 3: `python3 -m http.server 8080`  (then open `http://localhost:8080`)
- Node (serve): `npx serve -l 8080 .`

## Notes
- This demo does not process real payments.
- Data is static and stored in the client.
- You can customize `js/data/products.js` and styles in `css/styles.css`.
