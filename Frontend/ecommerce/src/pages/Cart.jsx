import {useState, useEffect} from 'react';
import {getCart , increaseQuantity , decreaseQuantity , removeFromCart} from '../utils/cart';
import './cart.css'
import {useNavigate} from 'react-router-dom'

function Cart() {

    const [cartItems, setCartItems] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        setCartItems(getCart());
    }, []);

    const loadCart = () =>{
        setCartItems(getCart());
    };
    useEffect(() => {
        loadCart();
    }, []);

    const totalAmount = cartItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const handleBuyNow = (item) => {

        if (item.stock !== "Available") {
            alert("This product is currently out of stock.");
            return;
        }

        navigate("/checklist", {
            state: {
                buyNowItem: item
            }
        });
    };
    
    return(
       
         <div className="cart-page">
            <h1>Your Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <h3>Your cart is empty.</h3>
            ) : (
                <>
                {cartItems.map((item) => (
                    <div key={item.id} className = "cart-image">
                       
                        <img 
                            // src = {`http://127.0.0.1:8000${item.image}`}
                            src = {item.image}
                            alt = {item.name}
                        />
                   
                        <div className = "cart-info">
                            <h3>{item.name}</h3>
                            <p>Price :₹{Number(item.price).toLocaleString("en-IN")}</p>

                            <div className = "quantity-box">
                                <button
                                    onClick ={() => {
                                        decreaseQuantity(item.id);
                                        loadCart();
                                    }}
                                    >
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button 
                                    onClick = {() =>{
                                        increaseQuantity(item.id);
                                        loadCart();
                                    }}
                                    >
                                    +
                                </button>

                            </div>
                            <p>Total Price:₹{Number(item.price * item.quantity).toLocaleString("en-IN")}</p>
                            <p>Stock: {
                                item.stock === "Available" ? 
                                    "🟢 In Stock"
                                 : 
                                    "🔴 Out of Stock"
                                
                                }
                            </p>
                            <div className = "cart-buttons">
                                <button
                                    className="buy-btn"
                                    onClick={() => handleBuyNow(item)}
                                    disabled={item.stock !== "Available"}
                                >
                                    {item.stock === "Available" ? "Buy Now" : "Out of Stock"}
                                </button>
                                <button className = "remove-btn"
                                    onClick = {() =>{
                                        removeFromCart(item.id);
                                        loadCart();
                                        alert("Product removed from cart")
                                    }}
                                    >
                                    Remove

                                </button>
                            </div>
                            
                            
                        </div>
                    </div>
                ))}
            <div className = "cart-summary">
                <h2>Order Summary</h2>

                <p>Items: {cartItems.length}</p>

                <p>Total:₹{Number(totalAmount).toLocaleString("en-IN")}</p>

                <button onClick = {() => navigate('/checklist')}>Proceed to checkout</button>

            </div>

                </>
            )}
        </div>
    )
}

export default Cart;