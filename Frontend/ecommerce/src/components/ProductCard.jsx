import './ProductCard.css';
import {Link , useNavigate } from 'react-router-dom';
import {FaHeart , FaRegHeart} from "react-icons/fa";
import {addToWishlist , removeFromWishlist, getWishlist } from "../utils/wishlist";
import {useState, useEffect} from "react";
import { addToCart } from "../utils/cart";

function ProductCard({ product }){
    const navigate = useNavigate();
    const [isWishlisted , setIsWishlisted] = useState(false);
    useEffect(() => {
        const wishlist = getWishlist();
        const exists = wishlist.some((item) => item.id === product.id );
        setIsWishlisted(exists);
    } , [product.id]);

    const handleWishlist = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
            setIsWishlisted(false);
        } else {
            addToWishlist(product);
            setIsWishlisted(true);
        }
    };

    const handleAddToCart = () => {
        if (product.stock !== "Available") {
            alert("This product is currently out of stock.");
            return;
        }
        addToCart(product);
        alert("Product added to cart.");
    };

    const handleBuyNow = () => {
        if (product.stock !== "Available") {
            alert("This product is currently out of stock.");
            return;
        }
        navigate("/checklist", {
            state: {
                buyNowItem: {
                    ...product,
                    quantity: 1
                }
            }
        });
    };
    return (
        <div className = "product-card">
            <div className="wishlist-icon" onClick={handleWishlist}>
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </div>
            
            <Link to = {`/product/${product.id}`}>
            <img 
                // src = {`http://127.0.0.1:8000${product.image}`}
                src = {product.image}
                alt = {product.name}
            />
            </Link>
            <Link to = {`/product/${product.id}`} className = "product-link">
                <h3>{product.name}</h3>
            </Link>
            <p>Brand : {product.brand}</p>
            <p>Rs.{Number(product.price).toLocaleString("en-IN")}</p>
            {
                product.stock == "Available" ? (
                    <p className = "in-stock"> 🟢In Stock</p>
                ) : (
                    <p className = "out-stock"> 🔴Out of Stock</p>
                )
            }
            <div className = "cart-btns">

                <button
                    className="stock-btn"
                    onClick={handleAddToCart}
                    disabled={product.stock !== "Available"}
                >
                    {product.stock === "Available"
                        ? "Add to Cart"
                        : "Out of Stock"}
                </button>

                <button
                    className="buy-btn"
                    onClick={handleBuyNow}
                    disabled={product.stock !== "Available"}
                >
                    {product.stock === "Available"
                        ? "Buy Now"
                        : "Out of Stock"}
                </button>

            </div>
             
        </div>
    )
}

export default ProductCard;