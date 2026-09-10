import { useEffect, useState } from "react";
import { getCart, saveCart } from "../utils/cart";
import { useNavigate , useLocation } from "react-router-dom";
import api from "../services/api";
import './Checklist.css';

function Checkout() {

    const navigate = useNavigate();
    const location = useLocation();
    const isLoggedIn = !!localStorage.getItem("access");

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const [customer, setCustomer] = useState({
        customer_name: "",
        phone: "",
        address: "",
        city: "",
        pincode: ""
    });

    useEffect(() => {

        if (!isLoggedIn) {
            navigate("/login");
        }

    }, [isLoggedIn, navigate]);

    useEffect(() => {

        if (location.state?.buyNowItem) {

            setCartItems([
                location.state.buyNowItem
            ]);

        } else {

            setCartItems(getCart());

        }

    }, [location.state]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCustomer({
            ...customer,
            [name]: value
        });
    };

    const totalAmount = cartItems.reduce((total, item) => {
        return total + Number(item.price) * item.quantity;
    }, 0);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        // Validate customer name
        if (!/^[A-Za-z\s]+$/.test(customer.customer_name)) {
            alert("Please enter a valid name.");
            return;
        }

        // Validate phone number
        if (!/^[6-9]\d{9}$/.test(customer.phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        // Validate pincode
        if (!/^\d{6}$/.test(customer.pincode)) {
            alert("Please enter a valid 6-digit pincode.");
            return;
        }

        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        try {
            setLoading(true);

            const orderData = {
                ...customer,

                total_amount: totalAmount,

                items: cartItems.map((item) => ({
                    product: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            };

            console.log("Sending order:", orderData);

            const response = await api.post("orders/", orderData);
            console.log("Order created:", response.data);

            // Clear purchased items from cart
            if (location.state?.buyNowItem) {

                const purchasedId = location.state.buyNowItem.id;

                const updatedCart = getCart().filter(
                    item => item.id !== purchasedId
                );

                saveCart(updatedCart);

            } else {

                // Entire cart was purchased
                saveCart([]);

            }

            // Go to order success page
            navigate("/order-success", {
                state: {
                    order: response.data
                }
            });

        } catch (error) {
            console.error("Order failed:", error);

            alert(
                error.response?.data?.error ||
                "Failed to place order. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">

            <h1>Checkout</h1>

            <form onSubmit={handlePlaceOrder}>

                <div className="customer-details">

                    <h2>Customer Details</h2>

                    <div className = "customer-info">
                    <input
                        type="text"
                        name="customer_name"
                        placeholder="Full Name"
                        value={customer.customer_name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={customer.phone}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="address"
                        placeholder="Address"
                        value={customer.address}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={customer.city}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="pincode"
                        placeholder="Pincode"
                        value={customer.pincode}
                        onChange={handleChange}
                        required
                    />

                    </div>

                </div>


                {/* Order Summary */}

                <div className="order-summary">

                    <h2>Order Summary</h2>

                    {cartItems.map((item) => (
                        <div key={item.id}>

                            <h3>{item.name}</h3>

                            <p>
                                ₹{Number(item.price).toLocaleString("en-IN")}
                                {" "}×{" "}
                                {item.quantity}
                            </p>

                        </div>
                    ))}

                    <h2>
                        Total: ₹{totalAmount.toLocaleString("en-IN")}
                    </h2>

                </div>

                <button className = "order-btn"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Placing Order..." : "Place Order"}
                </button>

            </form>

        </div>
    );
}

export default Checkout;