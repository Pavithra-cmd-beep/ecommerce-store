
# 🛍️ E-Commerce Storefront

A responsive e-commerce web application built using React. Users can browse products, view product details, filter products by category, search products, sort by price, and manage their shopping cart.

## 🌐 Live Demo

[View Live Website](ADD_YOUR_VERCEL_OR_NETLIFY_URL_HERE)

## 📌 Project Description

This project is a React-based e-commerce storefront that fetches product information from the Fake Store API.

It provides a simple shopping experience with product browsing, individual product details, and shopping cart management.

## ✨ Features

- Display products fetched from Fake Store API.
- View product images, titles, prices, and ratings.
- View detailed product information.
- Filter products by category.
- Search products by title.
- Sort products by price.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove individual products from the cart.
- Clear the entire shopping cart.
- Calculate item subtotals and grand total.
- Display live cart item count in the navigation bar.
- Save cart data using localStorage.
- Loading and error messages.
- Responsive design for desktop, tablet, and mobile.
- React Router navigation.
- Custom 404 page for invalid routes.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Fake Store API
- Vite
- localStorage
- Git and GitHub

## 🔗 API Used

Fake Store API

https://fakestoreapi.com/

API endpoints used:

- `/products` – Fetch products.
- `/products/:id` – Fetch individual product details.
- `/products/categories` – Fetch product categories.
- `/products/category/:categoryName` – Fetch products by category.
- `/products?limit=5&sort=desc` – Fetch limited and sorted products.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Open the local URL displayed in your terminal, usually:

http://localhost:5173/

## 📁 Project Structure

```text
ecommerce-store/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── productListing.jsx
│   │   ├── productDetails.jsx
│   │   └── cart.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── .gitignore
├── package.json
├── index.html
└── README.md
```

*Note: Adjust the folder structure if your actual project is different.*

## 🚀 Deployment

**Live Website:** ADD_YOUR_DEPLOYED_WEBSITE_URL

**GitHub Repository:** ADD_YOUR_GITHUB_REPOSITORY_URL

## 🤖 AI Assistance Disclosure

AI tools were used as learning and development assistance during this project. They helped with understanding React concepts, debugging errors, improving component structure, and writing CSS.

The project code was reviewed, customized, and tested as part of the development process.

## 👨‍💻 Author

Your Name

React E-Commerce Storefront Project
