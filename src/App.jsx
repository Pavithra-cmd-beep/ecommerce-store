
import { useState, useEffect } from 'react';
import './App.css';

import {
    BrowserRouter,
    Link,
    Route,
    Routes,
    NavLink
} from 'react-router-dom';

import { ProductListing } from './components/productListing';
import { ProductDetails } from './components/productDetails';
import { Cart } from './components/cart';

function App() {

    let [categories, setCategories] = useState([]);

    // Load cart from localStorage when the app starts
    let [cartItems, setCartItems] = useState(() => {
        try {
            let savedCart = localStorage.getItem("cartItems");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error loading cart:", error);
            return [];
        }
    });

    // Save cart whenever cartItems changes
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    // Fetch categories
    useEffect(() => {
        fetch("https://fakestoreapi.com/products/categories")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch categories");
                }
                return response.json();
            })
            .then(data => setCategories(data))
            .catch(error => console.error(error));
    }, []);

    // Calculate total cart quantity
    let cartCount = cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );

    return (
        <BrowserRouter>

            <header>
                <h1>E-Commerce</h1>

                <div className="header-cart">
                    <Link to="/cart">
                        🛒 My Cart ({cartCount})
                    </Link>
                </div>
            </header>

            <nav>
                <NavLink to="/" end>
                    HOME
                </NavLink>

                {categories.map(category => (
                    <NavLink
                        key={category}
                        to={`/categories/${category}`}
                    >
                        {category.toUpperCase()}
                    </NavLink>
                ))}
            </nav>

            <Routes>

                {/* Home page */}
                <Route
                    path="/"
                    element={
                        <ProductListing
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                {/* Category page */}
                <Route
                    path="/categories/:category"
                    element={
                        <ProductListing
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                {/* Product details page */}
                <Route
                    path="/product/:id"
                    element={
                        <ProductDetails
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                {/* Cart page */}
                <Route
                    path="/cart"
                    element={
                        <Cart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                {/* 404 page */}
                <Route
                    path="*"
                    element={
                        <div className="not-found">
                            <h1>404 - Page Not Found</h1>
                            <p>Sorry, the page you are looking for does not exist.</p>
                            <Link to="/">Back to Home</Link>
                        </div>
                    }
                />

            </Routes>

            <footer>
                <p>© 2026 E-Commerce Store | All Rights Reserved</p>
            </footer>

        </BrowserRouter>
    );
}

export default App;
