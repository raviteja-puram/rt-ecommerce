import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';
import './ProductDetails.css';
import {Link} from 'react-router-dom';
import {addToCart} from '../utils/cart';
import {useNavigate} from 'react-router-dom';
import {addToWishlist} from '../utils/wishlist'


function ProductDetails() {

    const {id} = useParams();
    const[product , setProduct] = useState(null);
    const navigate = useNavigate();
    const handleAddToCart = () => {
        if (product.stock !== "Available") {
            alert("This product is currently out of stock.");
            return;
        }
        addToCart(product);
        navigate("/cart");
    };

    const handleAddToWishlist = () => {
        addToWishlist(product);
        navigate('/wishlist')
    };
    useEffect(() =>{
        fetchProduct();
    }, [id])

    const fetchProduct = async() => {
       try {
            const response = await api.get(`products/${id}/`);
            setProduct(response.data);
        } catch (error) {
            console.error(error);
        }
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

    if(!product) {
        return <h2>Loading....</h2>
    }

    return (
    <div className="product-details">
        <div className = "product-image">
            <img
                // src={`http://127.0.0.1:8000${product.image}`}
                src={product.image}
                alt={product.name}
            />
        </div>
        <div className = "product-info">
            <h1>{product.name}</h1>

        <p>
           Price : ₹{Number(product.price).toLocaleString("en-IN")}
        </p>

        <p>Brand : {product.brand}</p>

        <p> Stock : {
            product.stock == "Available" ? (
                <p>🟢 In Stock</p>
            ) : (
                <p>🔴 Out of Stock</p>
            )
        }
            
        </p>
        
        <p>
           <b>Description :</b> {product.description}
        </p>

           <div className="buttons">

            <button
                onClick={handleAddToCart}
                className="cart-btn"
                disabled={product.stock !== "Available"}
            >
                {product.stock === "Available"
                    ? "Add to Cart"
                    : "Out of Stock"}
            </button>

            <button
                onClick={handleAddToWishlist}
                className="wish-btn"
            >
                Add to Wishlist
            </button>

            <button
                onClick={handleBuyNow}
                className="buy-btn"
                disabled={product.stock !== "Available"}
            >
                {product.stock === "Available"
                    ? "Buy Now"
                    : "Out of Stock"}
            </button>

        </div>
                
        </div>
        

    </div>
);
}


export default ProductDetails;