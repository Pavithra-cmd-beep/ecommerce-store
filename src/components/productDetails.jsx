
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import loadimg3 from "../assets/loadimg3.gif";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    let [product, setProduct] = useState(null);
    let [load, setLoad] = useState(false);
    let [error, setError] = useState("");

    let params = useParams();

    // Fetch individual product details
    useEffect(() => {
        setLoad(true);
        setError("");
        setProduct(null);

        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }
                return response.json();
            })
            .then(data => {
                setProduct(data);
            })
            .catch(error => {
                console.log(error);
                setError("Unable to load product details. Please try again.");
            })
            .finally(() => {
                setLoad(false);
            });

    }, [params.id]);

    // Add product to cart
    const addTocart = (product) => {

        let existingItem = cartItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            setCartItems(prev =>
                prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );

        } else {

            let productWithQuantity = {
                ...product,
                quantity: 1
            };

            setCartItems(prev => [
                ...prev,
                productWithQuantity
            ]);

        }
    };

    return (
        <>

            {/* Loading */}
            {load && (
                <div className="loading">
                    <img
                        src={loadimg3}
                        height="50"
                        width="50"
                        alt="Loading..."
                    />
                </div>
            )}

            {/* Error message */}
            {error && (
                <p className="error">{error}</p>
            )}

            {/* Product details */}
            {!load && !error && product && (

                <div className="pdetails">

                    <div className="product-image">
                        <img
                            src={product.image}
                            alt={product.title}
                        />
                    </div>

                    <div className="product-info">

                        <h1 className="title">
                            {product.title}
                        </h1>

                        <p className="category">
                            Category: {product.category}
                        </p>

                        <p className="description">
                            {product.description}
                        </p>

                        <h2 className="price">
                            ${product.price.toFixed(2)}
                        </h2>

                        <p className="rating">
                            ⭐ Rating: {product.rating?.rate ?? "N/A"}
                        </p>

                        <p className="count">
                            Total Reviews: {product.rating?.count ?? 0}
                        </p>

                        <button
                            className="cart-btn"
                            onClick={() => addTocart(product)}
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            )}

        </>
    );
};
