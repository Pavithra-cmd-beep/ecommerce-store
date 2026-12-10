
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import loadimg3 from "../assets/loadimg3.gif";

export const ProductListing = ({ cartItems = [], setCartItems }) => {
    let [products, setProducts] = useState([]);
    let [load, setLoad] = useState(false);
    let [error, setError] = useState("");
    let [search, setSearch] = useState("");
    let [sort, setSort] = useState("");

    let params = useParams();

    useEffect(() => {
        setLoad(true);
        setError("");

        let url = params.category
            ? `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`
            : "https://fakestoreapi.com/products";

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to load products");
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
            })
            .catch(() => {
                setError("Something went wrong while loading products. Please try again.");
            })
            .finally(() => {
                setLoad(false);
            });

    }, [params.category]);

    const addToCart = (product) => {
        let existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ]);
        }
    };

    let filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <>
            <h2>Product Listing</h2>

            <div className="product-controls">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="">Sort by price</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>
            </div>

            {load && (
                <p>
                    <img src={loadimg3} height="50" width="50" alt="Loading..." />
                </p>
            )}

            {error && <p className="error">{error}</p>}

            {!load && !error && filteredProducts.length === 0 && (
                <p>No products found.</p>
            )}

            <section id="gallary">
                {filteredProducts.map(product => (
                    <div key={product.id}>
                        <img src={product.image} alt={product.title} />

                        <ul>
                            <li>{product.title}</li>
                            <li>Price Rs. {product.price}</li>
                            <li>Rating {product.rating?.rate}</li>
                            <li>
                                <Link to={`/product/${product.id}`}>
                                    View Details
                                </Link>
                            </li>
                            <li>
                                <button
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </li>
                        </ul>
                    </div>
                ))}
            </section>
        </>
    );
};
