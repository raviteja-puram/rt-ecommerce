import { useEffect, useState } from "react";
import { getWishlist, removeFromWishlist } from "../utils/wishlist";
import { addToCart } from "../utils/cart";
import "./Wishlist.css";

function Wishlist() {
    const [wishlistItems, setWishlistItems] = useState([]);

    const loadWishlist = () => {
        setWishlistItems(getWishlist());
    };

    useEffect(() => {
        loadWishlist();
    }, []);

    return (
        <div className="wish-page">
            <h1>My Wishlist ❤️</h1>

            {wishlistItems.length === 0 ? (
                <h3>Your wishlist is empty.</h3>
            ) : (
                wishlistItems.map((item) => (
                    <div key={item.id} className="wish-image">

                        <img
                            src={`http://127.0.0.1:8000${item.image}`}
                            alt={item.name}
                        />

                        <div className="wish-info">

                            <h3>{item.name}</h3>

                            <p>
                                Price : ₹{Number(item.price).toLocaleString("en-IN")}
                            </p>

                            <p>
                                Brand : {item.brand}
                            </p>

                            <p>
                                Stock :{" "}
                                {item.stock === "Available"
                                    ? "🟢 In Stock"
                                    : "🔴 Out of Stock"}
                            </p>
                                <div className = "wish-buttons">
                                <button
                                    className="buy-btn"
                                    disabled={item.stock !== "Available"}
                                    onClick={() => {

                                        if (item.stock !== "Available") {
                                            alert("This product is currently out of stock.");
                                            return;
                                        }

                                        addToCart(item);
                                        removeFromWishlist(item.id);
                                        loadWishlist();

                                        alert("Product added to cart.");
                                    }}
                                >
                                    {item.stock === "Available"
                                        ? "Add to Cart"
                                        : "Out of Stock"}
                                </button>

                                <button
                                    className="remove-btn"
                                    onClick={() => {
                                        removeFromWishlist(item.id);
                                        loadWishlist();
                                        alert("Product removed from Whishlist")
                                    }}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    </div>
                ))
            )}
        </div>
    );
}

export default Wishlist;