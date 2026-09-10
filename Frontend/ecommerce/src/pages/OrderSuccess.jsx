import { useLocation, Link } from "react-router-dom";
import './OrderSuccess.css';

function OrderSuccess() {

    const location = useLocation();

    const order = location.state?.order;

    if (!order) {
        return (
            <div>
                <h2>Order information not found.</h2>

                <Link to="/">
                    Go to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="order-success">

            <h1>🎉 Order Placed Successfully!</h1>

            <h2>Order #{order.id}</h2>

            <p>
                Thank you, <strong>{order.customer_name}</strong>! <br/><br/>
           
                Your order has been placed successfully.
            </p>

            <div className="success-details">

                <h3>Order Details</h3>

                <p>
                    <strong>Order ID:</strong> #{order.id} <br/> <br/>
                
                    <strong>Status:</strong>{" "}
                    <span className={`order-status ${order.status}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                <br/> <br/>
                    <strong>Total:</strong> ₹
                    {Number(order.total_amount).toLocaleString("en-IN")}
                </p>

            </div>

            <div className="success-buttons">

                <Link to={`/orders/${order.id}`}>
                    <button className="view-order-btn">
                        View Order
                    </button>
                </Link>

                <Link to="/">
                    <button className="continue-btn">
                        Continue Shopping
                    </button>
                </Link>

            </div>

        </div>
    );
}

export default OrderSuccess;