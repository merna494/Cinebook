
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:4000/auth/signup",
                { name, email, password }
            );

            alert("Account created successfully!");
            console.log(response.data);

        } catch (error) {
            alert(error.response?.data?.message || "Signup failed");
            console.log(error);
        }
    };

    return (
        <div style={{
            minHeight: "85vh",
            backgroundColor: "#141414",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            padding: "30px"
        }}>

            <div style={{
                backgroundColor: "#222",
                padding: "40px",
                borderRadius: "15px",
                width: "100%",
                maxWidth: "400px",
                boxShadow: "0 5px 25px rgba(0,0,0,0.5)",
                boxSizing: "border-box"
            }}>

                <h1 style={{
                    textAlign: "center",
                    color: "#e50914",
                    marginBottom: "10px"
                }}>
                    Join CineBook 🎬
                </h1>

                <p style={{
                    textAlign: "center",
                    color: "#bbb",
                    marginBottom: "30px"
                }}>
                    Create your account and start booking movies.
                </p>

                <form onSubmit={handleSignup}>

                    <div style={{ marginBottom: "20px" }}>
                        <label>Full Name:</label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            style={{
                                width: "100%",
                                padding: "13px",
                                marginTop: "8px",
                                backgroundColor: "#333",
                                color: "white",
                                border: "1px solid #555",
                                borderRadius: "6px",
                                boxSizing: "border-box"
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <label>Email:</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: "100%",
                                padding: "13px",
                                marginTop: "8px",
                                backgroundColor: "#333",
                                color: "white",
                                border: "1px solid #555",
                                borderRadius: "6px",
                                boxSizing: "border-box"
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: "25px" }}>
                        <label>Password:</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{
                                width: "100%",
                                padding: "13px",
                                marginTop: "8px",
                                backgroundColor: "#333",
                                color: "white",
                                border: "1px solid #555",
                                borderRadius: "6px",
                                boxSizing: "border-box"
                            }}
                        />
                    </div>

                    <button type="submit" style={{
                        width: "100%",
                        backgroundColor: "#e50914",
                        color: "white",
                        padding: "14px",
                        border: "none",
                        borderRadius: "7px",
                        fontSize: "17px",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}>
                        Create Account
                    </button>

                </form>

                <p style={{
                    textAlign: "center",
                    color: "#bbb",
                    marginTop: "25px"
                }}>
                    Already have an account?{" "}
                    <Link to="/login" style={{
                        color: "#e50914",
                        textDecoration: "none",
                        fontWeight: "bold"
                    }}>
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Signup;
