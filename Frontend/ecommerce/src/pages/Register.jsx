import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await api.post(
                "register/",
                formData
            );

            alert(
                response.data.message ||
                "Registration successful."
            );

            navigate("/login");

        } catch (error) {

            console.error("Registration failed:", error);

            const errorMessage =
                error.response?.data?.error ||
                "Registration failed. Please try again.";

            alert(errorMessage);

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="register-page">

                <h1>Create Account</h1>

                <form onSubmit={handleRegister}>
                    
                    <div className = "register-fields">
                        <strong>Username : 
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                        </strong>

                        <strong>Email :
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        </strong>

                        <strong>Password :
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        </strong>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : "Register"}
                    </button>

                
                    
                </form>

                <p>
                    Already have an account?{" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>

            

        </div>
    );
}

export default Register;