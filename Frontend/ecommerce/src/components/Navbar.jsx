import './Navbar.css';
import { FaShoppingCart, FaHome, FaHeart, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCart } from "../utils/cart";
import { getWishlist } from "../utils/wishlist";
import api from "../services/api";

function Navbar({ searchTerm, setSearchTerm }) {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("access")
    );

    const [username, setUsername] = useState(
        localStorage.getItem("username") || ""
    );

    const [showAccount, setShowAccount] = useState(false);
    const [email, setEmail] = useState("");

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("username");

        setIsLoggedIn(false);
        setUsername("");
        setEmail("");
        setShowAccount(false);
    };

    useEffect(() => {
        const handleLogin = () => {
            setIsLoggedIn(true);
            setUsername(localStorage.getItem("username") || "");
        };

        window.addEventListener("login", handleLogin);

        return () => {
            window.removeEventListener("login", handleLogin);
        };
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            if (!isLoggedIn) return;

            try {
                const response = await api.get("user/");
                setUsername(response.data.username);
                setEmail(response.data.email);
            } catch (error) {
                console.error("Failed to fetch user details:", error);
            }
        };

        fetchUser();
    }, [isLoggedIn]);

    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        const updateCartCount = () => {
            const cart = getCart();

            const count = cart.reduce(
                (total, item) => total + item.quantity,
                0
            );

            setCartCount(count);
        };

        updateCartCount();

        window.addEventListener("cartUpdated", updateCartCount);

        return () => {
            window.removeEventListener("cartUpdated", updateCartCount);
        };
    }, []);

    useEffect(() => {
        const updateWishlistCount = () => {
            const wishlist = getWishlist();
            setWishlistCount(wishlist.length);
        };

        updateWishlistCount();

        window.addEventListener("wishlistUpdated", updateWishlistCount);

        return () => {
            window.removeEventListener("wishlistUpdated", updateWishlistCount);
        };
    }, []);

    return (
        <div className="navbar">

            <div className="logo">
                𝑅𝒯 𝒮𝓉𝑜𝓇𝑒
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search for Products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="navbar-links">
                <Link to="/">
                    <FaHome />
                    <span>Home</span>
                </Link>
                <Link to="/Wishlist">
                    <FaHeart />
                    <span>Wishlist({wishlistCount})</span>
                </Link>
                <Link to="/Cart">
                    <FaShoppingCart />
                    <span>Cart({cartCount})</span>
                </Link>
                <Link to="/orders">
                    <span>Orders</span>
                </Link>
                {isLoggedIn ? (
                    <div className="user-section">
                        <button
                            className="account-btn"
                            onClick={() => setShowAccount(!showAccount)}
                        >
                            <FaUserCircle />
                            <span>Account</span>
                            <span>{showAccount ? "▴" : "▾"}</span>
                        </button>

                        {showAccount && (
                            <div className="account-dropdown">
                                <div className="account-profile">
                                    <div className="profile-avatar">
                                        {username
                                            ? username.charAt(0).toUpperCase()
                                            : <FaUserCircle />
                                        }
                                    </div>
                                    <div className="profile-details">
                                        <h3>{username || "User"}</h3>
                                        <p>{email || "Email not available"}</p>
                                    </div>

                                </div>
                                <div className="account-divider"></div>
                                <button
                                    className="account-logout"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                ) : (

                    <Link to="/login">
                        <button>
                            <FaUserCircle /> Login
                        </button>
                    </Link>

                )}

            </div>

        </div>
    );
}

export default Navbar;