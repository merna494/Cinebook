
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/home";
import Movies from "./pages/movies";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Admin from "./pages/admin";
import Bookings from "./pages/bookings";

function ProtectedAdmin() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!localStorage.getItem("token") || user?.role !== "admin") {
        return <h2>Access Denied. Admin only.</h2>;
    }

    return <Admin />;
}

function ProtectedBookings() {
    if (!localStorage.getItem("token")) {
        return <h2>Please login to view your bookings.</h2>;
    }

    return <Bookings />;
}

function Navigation() {
    const navigate = useNavigate();
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    useEffect(() => {
        const updateUser = () => {
            setUser(JSON.parse(localStorage.getItem("user")));
        };

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        navigate("/");
    };

    const linkStyle = {
        color: "white",
        textDecoration: "none",
        fontSize: "16px",
        padding: "10px 12px"
    };

    return (
        <nav style={{
            backgroundColor: "#111",
            padding: "12px 5%",
            borderBottom: "2px solid #e50914",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
            <h2 style={{ color: "#e50914", margin: 0 }}>
                CineBook 🎬
            </h2>

            <div style={{ display: "flex", gap: "12px" }}>
                <Link style={linkStyle} to="/">Home</Link>
                <Link style={linkStyle} to="/movies">Movies</Link>
                <Link style={linkStyle} to="/bookings">Bookings</Link>

                {!user ? (
                    <>
                        <Link style={linkStyle} to="/login">Login</Link>
                        <Link style={linkStyle} to="/signup">Signup</Link>
                    </>
                ) : (
                    <>
                        {user.role === "admin" && (
                            <Link style={linkStyle} to="/admin">Admin</Link>
                        )}

                        <button onClick={logout} style={{
                            backgroundColor: "#e50914",
                            color: "white",
                            border: "none",
                            padding: "9px 18px",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

function Footer() {
    const linkStyle = {
        color: "#bbb",
        textDecoration: "none",
        fontSize: "14px"
    };

    return (
        <footer style={{
            backgroundColor: "#111",
            color: "white",
            padding: "35px 6% 20px",
            borderTop: "2px solid #e50914",
            marginTop: "50px"
        }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "30px"
            }}>
                <div style={{ maxWidth: "300px" }}>
                    <h2 style={{ color: "#e50914", marginTop: 0 }}>
                        CineBook 🎬
                    </h2>
                    <p style={{ color: "#bbb", lineHeight: "1.6" }}>
                        Your favorite movies, your favorite seats.
                        Book your next cinema experience with CineBook.
                    </p>
                </div>

                <div>
                    <h3>Quick Links</h3>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                    }}>
                        <Link style={linkStyle} to="/">Home</Link>
                        <Link style={linkStyle} to="/movies">Movies</Link>
                        <Link style={linkStyle} to="/bookings">My Bookings</Link>
                    </div>
                </div>

                <div>
                    <h3>Contact</h3>
                    <p style={{ color: "#bbb" }}>Email: support@cinebook.com</p>
                    <p style={{ color: "#bbb" }}>Enjoy your movie experience!</p>
                </div>
            </div>

            <div style={{
                borderTop: "1px solid #333",
                marginTop: "30px",
                paddingTop: "18px",
                textAlign: "center",
                color: "#777",
                fontSize: "13px"
            }}>
                © 2026 CineBook. All rights reserved.
            </div>
        </footer>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Navigation />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/admin" element={<ProtectedAdmin />} />
                <Route path="/bookings" element={<ProtectedBookings />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}
export default App;
