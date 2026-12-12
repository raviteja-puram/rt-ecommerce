import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "./OrderDetails.css";

function OrderDetails() {

    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        try {
            const response = await api.get(`orders/${id}/`);
            console.log(response.data);
            setOrder(response.data);
        } catch (error) {
            console.error("Failed to fetch order:", error);
        } finally {
            setLoading(false);
        }
    };
    const handleCancelOrder = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await api.post(`orders/${id}/cancel/`);
            alert("Order cancelled successfully.");

            // Fetch updated order status
            fetchOrder();
        } catch (error) {
            console.error("Failed to cancel order:", error);
            alert(
                error.response?.data?.error ||
                "Failed to cancel order."
            );
        }
    };

    if (loading) {
        return <h2>Loading Order...</h2>;
    }

    if (!order) {
        return <h2>Order not found.</h2>;
    }

    return (
        <>
        <div className="order-details-page">
            <div className="order-info">
                <h1>Order #{order.id}</h1>
                <strong>Status:</strong>{" "}
                {/* <span className={`order-status ${order.status}`}>
                    {order.status}
                </span> */}
                <span className={`order-status ${order.status}`}>
                    {order.status === "pending" && "🟡 Pending"}
                    {order.status === "confirmed" && "🟢 Confirmed"}
                    {order.status === "shipped" && "🔵 Shipped"}
                    {order.status === "delivered" && "✅ Delivered"}
                    {order.status === "cancelled" && "❌ Cancelled"}
                </span>

                <p>
                    <strong>Order Date:</strong>{" "}
                    {new Date(
                        order.created_at
                    ).toLocaleDateString("en-IN")}
                </p>

                <p>
                    <strong>Customer:</strong>{" "}
                    {order.customer_name}
                </p>

                <p>
                    <strong>Phone:</strong>{" "}
                    {order.phone}
                </p>

                <p>
                    <strong>Address:</strong>{" "}
                    {order.address}
                </p>

                <p>
                    <strong>City:</strong>{" "}
                    {order.city}
                </p>

                <p>
                    <strong>Pincode:</strong>{" "}
                    {order.pincode}
                </p>

            </div>

            
            <div className = "products-section">
                <h2>Products</h2>

                <div className="order-products">

                    {order.items.map((item) => (

                        <div
                            key={item.id}
                            className="order-product"
                        >

                            <img
                                // src={`http://127.0.0.1:8000${item.product_image}`}
                                src={item.product_image}
                                alt={item.product_name}
                            />

                            <div>

                                <h3>
                                    {item.product_name}
                                </h3>

                                <p>
                                    Quantity: {item.quantity}
                                </p>

                                <p>
                                    Price: ₹
                                    {Number(
                                        item.price
                                    ).toLocaleString("en-IN")}
                                </p>

                                <h2>
                                    Total: ₹
                                    {Number(
                                        order.total_amount
                                    ).toLocaleString("en-IN")}
                                </h2>

                            </div>

                        </div>

                    ))}

                </div>
            </div>

        </div>
        <div>
            {order.status === "cancelled" ? (
                <div className="cancelled-order">
                    <h2>❌ This order has been cancelled.</h2>
                </div>
            ) : (
            <div className="order-tracker">

                <div className={`status-step ${["pending", "confirmed", "shipped", "delivered"].indexOf(order.status) >= 0 ? "active" : ""}`}>
                    <span>✓</span>
                    <p>Order Placed</p>
                </div>

                <div className={`status-line ${["confirmed", "shipped", "delivered"].includes(order.status) ? "active" : ""}`}></div>

                <div className={`status-step ${["confirmed", "shipped", "delivered"].includes(order.status) ? "active" : ""}`}>
                    <span>✓</span>
                    <p>Confirmed</p>
                </div>

                <div className={`status-line ${["shipped", "delivered"].includes(order.status) ? "active" : ""}`}></div>

                <div className={`status-step ${["shipped", "delivered"].includes(order.status) ? "active" : ""}`}>
                    <span>✓</span>
                    <p>Shipped</p>
                </div>

                <div className={`status-line ${order.status === "delivered" ? "active" : ""}`}></div>

                <div className={`status-step ${order.status === "delivered" ? "active" : ""}`}>
                    <span>✓</span>
                    <p>Delivered</p>
                </div>

            </div>
            )}
            {(order.status === "pending" ||
                order.status === "confirmed") && (

                <button
                    className="cancel-order-btn"
                    onClick={handleCancelOrder}
                >
                    Cancel Order
                </button>

            )}
        </div>
        </>
    );
}

export default OrderDetails;

