import { useEffect, useState } from "react";
import api from "../services/api";
import './Orders.css'
import { Link } from 'react-router-dom';

function Orders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchOrders();
    }, []);
    const fetchOrders = async () => {
        try {
            const response = await api.get("orders/");
            console.log(response.data);
            setOrders(response.data);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    };
    if (loading) {
        return <h2>Loading Orders...</h2>;
    }

    return (
        <div className="orders-page">
            <h1>My Orders</h1>
            {orders.length === 0 ? (
                <h3>You haven't placed any orders yet.</h3>
            ) : (
                orders.map((order) => (
                    <div
                        key={order.id}
                        className="order-card"
                    >
                        <h2>
                            Order #{order.id}
                        </h2>
                        <p>
                            <strong>Date:</strong>{" "}
                            {new Date(
                                order.created_at
                            ).toLocaleDateString("en-IN")}
                        </p>
                        <p>
                            <strong>Status:</strong>{" "}
                            <span className={`order-status ${order.status}`}>
                                {order.status}
                            </span>
                        </p>
                        <p>
                            <strong>Total:</strong>{" "}
                            ₹{Number(
                                order.total_amount
                            ).toLocaleString("en-IN")}
                        </p>
                        <h3>Items</h3>
                        {order.items.map((item) => (
                            <div
                                key={item.id}
                                className="order-item"
                            >
                                <img
                                    // src={`http://127.0.0.1:8000${item.product_image}`}
                                    src={item.product_image}
                                    alt={item.product_name}
                                />
                                <p>
                                        {item.product_name} × {item.quantity}
                                </p>
                                <p>
                                    <strong>Items:</strong>{" "}
                                    {order.items.reduce(
                                        (total, item) => total + item.quantity,
                                        0
                                    )}
                                </p>
                                <p>
                                    ₹{Number(
                                        item.price
                                    ).toLocaleString("en-IN")}
                                </p>
                            </div>

                        ))}
                        <Link to={`/orders/${order.id}`}>
                            <button className = "view-btn">
                                View Details
                            </button>
                        </Link>
                    </div>
                ))

            )}

        </div>
    );
}

export default Orders;