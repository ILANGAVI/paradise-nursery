# Paradise Nursery Shopping Application

A responsive online houseplant shop built with React, Vite, Redux Toolkit, and React Router-style client-side navigation.

## Features
- Welcome landing page with a Get Started button.
- Plant catalogue with three categories and six unique plants in each category.
- Add-to-cart controls that disable after a product is added.
- Shared navigation with Home, Plants, and Cart links and a live cart quantity.
- Shopping cart with item thumbnails, unit prices, line totals, quantity controls, and remove buttons.
- Cart subtotal and a Coming Soon checkout message.
- Continue Shopping navigation.
- Responsive layout for desktop and mobile.

## Run locally
1. Install Node.js (18 or newer).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Create a production build
Run `npm run build`. The production files will be created in `dist/`.

## Project structure
```text
paradise-nursery/
├── index.html
├── package.json
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── app/
│   │   └── store.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── AboutUs.jsx
│   │   ├── ProductList.jsx
│   │   └── CartItem.jsx
│   └── features/
│       └── cart/
│           └── CartSlice.jsx
```

## Technologies
- React functional components and hooks
- Redux Toolkit (`createSlice`, `configureStore`)
- React Redux (`Provider`, `useDispatch`, `useSelector`)
- Vite
