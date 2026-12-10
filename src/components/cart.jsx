
import { Link } from "react-router-dom";

export const Cart = ({ cartItems, setCartItems }) => {

    // Increase quantity
    const increaseQty = (id) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease quantity
    // Remove product if quantity reaches zero
    const decreaseQty = (id) => {
        setCartItems(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    // Remove individual product
    const removeItem = (id) => {
        setCartItems(prev =>
            prev.filter(item => item.id !== id)
        );
    };

    // Clear entire cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Calculate total quantity of products
    const totalProducts = cartItems.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    // Calculate grand total
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <div className="cart-container">

            <h1 className="cart-heading">
                My Shopping Cart
            </h1>

            {cartItems.length === 0 ? (

                // Empty cart
                <div className="empty-cart">
                    <h2>Your Cart is Empty!</h2>
                    <p>You haven't added any products yet.</p>

                    <Link to="/" className="continue-btn">
                        Continue Shopping
                    </Link>
                </div>

            ) : (

                <>

                    {/* Cart products table */}
                    <div className="cart-table-wrapper">

                        <table className="cart-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {cartItems.map(item => (

                                    <tr key={item.id}>

                                        <td>{item.id}</td>

                                        <td className="cart-product">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />
                                            <span>{item.title}</span>
                                        </td>

                                        <td>
                                            ${item.price.toFixed(2)}
                                        </td>

                                        <td>
                                            <div className="quantity-control">

                                                <button
                                                    onClick={() => decreaseQty(item.id)}
                                                    aria-label={`Decrease quantity of ${item.title}`}
                                                >
                                                    -
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    onClick={() => increaseQty(item.id)}
                                                    aria-label={`Increase quantity of ${item.title}`}
                                                >
                                                    +
                                                </button>

                                            </div>
                                        </td>

                                        <td>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>

                                        <td>
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {/* Cart bottom section */}
                    <div className="cart-bottom">

                        <div className="cart-actions">

                            <Link to="/" className="continue-btn">
                                Continue Shopping
                            </Link>

                            <button
                                className="clear-btn"
                                onClick={clearCart}
                            >
                                Clear Cart
                            </button>

                        </div>

                        {/* Order summary */}
                        <div className="cart-summary">

                            <h2>Order Summary</h2>

                            <p>
                                Total Products:
                                <span>{totalProducts}</span>
                            </p>

                            <p>
                                Total Amount:
                                <strong>${total.toFixed(2)}</strong>
                            </p>

                            <button
                                className="checkout-btn"
                                onClick={() => alert("Checkout feature coming soon!")}
                            >
                                Proceed to Checkout
                            </button>

                        </div>

                    </div>

                </>

            )}

        </div>
    );
};
