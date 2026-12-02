# OmniStore – Premium Online Shopping Experience

OmniStore is a modern, responsive e-commerce frontend application built using React.js and Vite. It provides a premium shopping interface where users can discover products, search and filter items, view product details, manage their shopping cart and wishlist, and explore a demo checkout experience.

## Project Overview

OmniStore is designed with a clean, minimalist interface using an elegant ivory, white, charcoal, and bronze colour palette.

The project demonstrates reusable React components, state management, routing, API integration, and responsive web design.

## Features

- **Product Discovery** – Browse and explore available products.
- **Product Search** – Search for products by name.
- **Category Filtering** – Filter products based on categories.
- **Product Details** – View individual product information.
- **Shopping Cart** – Add, remove, and manage cart items.
- **Wishlist** – Save and manage favourite products.
- **Checkout** – Explore a demo checkout workflow.
- **Order History** – View order records and order details.
- **Account Page** – Access the account interface.
- **Responsive Design** – Supports desktop and mobile screens.
- **Reusable Components** – Maintainable component-based architecture.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- React Context API
- React Hooks
- DummyJSON Products API
- Vite
- npm

## Project Structure

```text
omnistore/
│
├── public/
│
├── screenshots/
│   ├── homepage.png
│   ├── products.png
│   ├── product-details.png
│   ├── cart.png
│   └── wishlist.png
│
├── src/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── SearchBar.jsx
│   │   ├── SearchBar.css
│   │   ├── CategoryFilter.jsx
│   │   ├── CategoryFilter.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── ProductGrid.jsx
│   │   ├── ProductGrid.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   │
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── ProductDetails.jsx
│   │   ├── ProductDetails.css
│   │   ├── Cart.jsx
│   │   ├── Cart.css
│   │   ├── Wishlist.jsx
│   │   ├── Wishlist.css
│   │   ├── Checkout.jsx
│   │   ├── Checkout.css
│   │   ├── OrderHistory.jsx
│   │   ├── OrderHistory.css
│   │   ├── OrderDetails.jsx
│   │   ├── OrderDetails.css
│   │   ├── Account.jsx
│   │   └── Account.css
│   │
│   ├── services/
│   │   └── productService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd omnistore
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local development URL displayed in your terminal. By default:

```text
http://localhost:5173/
```

## Screenshots

Screenshots of the application can be added to the `screenshots/` folder.

### Homepage

![OmniStore Homepage](screenshots/homepage.png.jpeg)

### Product Listing

![OmniStore Products](screenshots/products.png.jpeg)

### Product Details

![Product Details](screenshots/product-details.png.jpeg)

### Shopping Cart

![Shopping Cart](screenshots/cart.png.jpeg)

### Wishlist

![Wishlist](screenshots/wishlist.png.jpeg)

Week 3 – Real Products, Detail Pages & Routing

This week focused on integrating real product data and implementing dynamic product navigation.

Features Implemented

Fetched 30 products from the DummyJSON API.

Implemented API loading and error states.

Integrated dynamic product detail pages using React Router.

Used the /product/:id route to display individual products.

Displayed product images, descriptions, ratings, and prices.

Added product not-found error handling.

Implemented a 404 page for invalid routes.

Tested direct URL access and page refresh functionality.

API Integration

Products API:

https://dummyjson.com/products?limit=30

Single Product API:

https://dummyjson.com/products/1

Categories API:

https://dummyjson.com/products/categories

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing reusable React components.
- Managing state with React Hooks.
- Sharing application data using Context API.
- Implementing page navigation using React Router DOM.
- Fetching and displaying product data from an API.
- Creating responsive layouts using CSS.
- Organising a frontend application using a structured folder architecture.
- Building interactive user interfaces.

## Project Information

**Project Name:** OmniStore

**Project Type:** E-commerce Frontend Application

**Internship:** SkillMe – Week 1 Project

**Developer:** Lakshaya R

## Future Improvements

- User authentication and registration.
- Backend and database integration.
- Secure payment gateway integration.
- Real order management.
- Enhanced product recommendations.


