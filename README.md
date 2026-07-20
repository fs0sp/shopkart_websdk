# ShopKart — React + Tailwind Product Website

A simple shopping storefront built with **React**, **Vite**, **React Router**, and **Tailwind CSS**.

## Features

- **Static login / logout** — credentials read from `src/data/users.json` (no backend)
- **Protected routes** — products, product detail, and cart require login
- **10 products** in a responsive grid, each with **Add to Cart** and **View Product**
- **Product detail** page with full description
- **Cart** with quantities, totals, remove, and clear

## Demo Credentials

| Email                  | Password  |
|------------------------|-----------|
| shivam@shopkart.com    | shivam123 |
| demo@shopkart.com      | demo123   |

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  context/       AuthContext + CartContext (React Context)
  components/    Navbar, ProductCard
  pages/         Login, Products, ProductDetail, Cart
  data/          users.json, products.json
```

## Note

This is a front-end demo. The login is **not** secure authentication — it only
compares against a local JSON file for demonstration purposes. Do not use this
login pattern in production; real auth must be validated server-side.
