# OmniStore – Modern E-Commerce Platform

A responsive e-commerce web application built with React, Vite and modern frontend technologies.

## Features

- Product listing with API integration
- Individual product details
- Shopping cart using React Context API
- Add, remove and update cart quantities
- Persistent cart using LocalStorage
- Wishlist functionality
- Checkout form with field-level validation
- Shipping and payment selection (demo only)
- Order confirmation with unique order ID
- Order history and order details
- Responsive user interface

## Tech Stack

- React.js
- Vite
- JavaScript
- React Router DOM
- Context API
- CSS3
- DummyJSON Products API
- Browser LocalStorage

## Project Structure

```text
src/
├── components/
├── context/
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   ├── Checkout.jsx
│   ├── OrderHistory.jsx
│   ├── OrderDetails.jsx
│   └── Account.jsx
├── App.jsx
└── main.jsx
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project:

```bash
cd omnistore
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Cart & Checkout

The application uses React Context API for global cart management and LocalStorage for cart persistence.

The checkout form validates customer details, including a 10-digit phone number and 6-digit postal code.

Successful checkout generates a demo order ID and saves the order locally.

**Note:** This project is for educational purposes. No real payments are processed.

## Screenshots

Add your project screenshots here:


## 📸 Project Screenshots

### 🏠 Homepage
![OmniStore Homepage](./screenshots/pic 1.jpeg)

### 🛍️ Products
![Products Page](./screenshots/pic 2.jpeg)

### 📦 Product Details
![Product Details](./screenshots/pic 3.jpeg)

### ❤️ Wishlist
![Wishlist Page](./screenshots/pic 4.jpeg)

### 🛒 Shopping Cart
![Shopping Cart](./screenshots/pic 5.jpeg)

### 💳 Checkout
![Checkout Page](./screenshots/pic 6.jpeg)

## Deployment

Deployed using Netlify.

Live Demo: https://omnistore-rlakshaya.netlify.app/

## Developer

Built as part of a Full Stack Web Development learning project.
