import { useState } from "react";
import api from "../services/api";
import {Link , useNavigate } from "react-router-dom";
import './Login.css';

function Login() {

    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const response = await api.post(
                "token/",
                formData
            );

            localStorage.setItem("access", response.data.access);
            localStorage.setItem("refresh", response.data.refresh);

            console.log(response.data);

            localStorage.setItem(
                "username",
                formData.username
            );
            window.dispatchEvent(new Event("login"));

            navigate("/");

        } catch (error) {

            console.error(error);

            setError(
                "Invalid username or password"
            );
        }
    };

    return (
        <div className="login-page">

            <h1>Login</h1>

            {error && (
                <p className="login-error">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div className = "login-fields">
                    <strong>Username :
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                        />

                    </strong>
                    <strong>Password :
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </strong>
               </div>
                    <button type="submit">
                        Login
                    </button>
                
            </form>
            <p>
                Don't have an account?{" "}
                <Link to="/register">
                    Register
                </Link>
            </p>

        </div>
    );
}

export default Login;