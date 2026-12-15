
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const posterImages = {
    "interstellar": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "inception": "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    "avatar: the way of water": "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    "titanic": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    "dune": "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
};

function getPoster(title) {
    if (!title) return "";
    return posterImages[title.trim().toLowerCase()] || "";
}
function Movies() {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:4000/movies/getallmovies")
            .then((response) => {
                setMovies(response.data.data);
            })
            .catch((error) => {
                console.log("Error fetching movies:", error);
            });
    }, []);

    const handleBookNow = (movie) => {
        navigate("/bookings", {
            state: { movie }
        });
    };

    return (
        <div style={{
            minHeight: "100vh",
            backgroundColor: "#141414",
            color: "white",
            padding: "40px 6%",
            boxSizing: "border-box"
        }}>

            <h1 style={{
                fontSize: "38px",
                color: "#e50914",
                marginBottom: "10px"
            }}>
                Discover Movies 🎬
            </h1>

            <p style={{
                color: "#bbb",
                fontSize: "17px",
                marginBottom: "35px"
            }}>
                Choose your favorite movie and book your cinema experience.
            </p>

            {movies.length === 0 ? (
                <p>No movies available yet.</p>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "25px"
                }}>
                    {movies.map((movie) => (
                        <div key={movie._id} style={{
                            backgroundColor: "#222",
                            borderRadius: "12px",
                            padding: "25px",
                            border: "1px solid #333",
                            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                            transition: "0.3s"
                        }}>
                            <img
                                  src={getPoster(movie.title)}
                                  alt={movie.title}
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}      
                                        style={{
                                                    width: "160px",
                                                    height: "220px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px",
                                                    marginBottom: "20px",
                                                    display: "block",
                                                    margin: "0 auto 20px"
                                                }}
                                                />

                            <h2 style={{
                                color: "white",
                                fontSize: "23px",
                                marginBottom: "18px"
                            }}>
                                {movie.title}
                            </h2>

                            <p style={{ color: "#bbb" }}>
                                <strong>Director:</strong> {movie.director}
                            </p>

                            <p style={{ color: "#bbb" }}>
                                <strong>Year:</strong> {movie.year}
                            </p>

                            <p style={{ color: "#bbb" }}>
                                <strong>Genre:</strong> {movie.genre}
                            </p>

                            <p style={{ color: "#bbb" }}>
                                <strong>Duration:</strong> {movie.duration} minutes
                            </p>

                            <p style={{
                                color: "#ffc107",
                                fontWeight: "bold",
                                fontSize: "17px"
                            }}>
                                ⭐ {movie.rating}/10
                            </p>

                            <button
                                onClick={() => handleBookNow(movie)}
                                style={{
                                    width: "100%",
                                    backgroundColor: "#e50914",
                                    color: "white",
                                    border: "none",
                                    padding: "13px",
                                    borderRadius: "7px",
                                    fontSize: "16px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    marginTop: "15px"
                                }}
                            >
                                Book Now →
                            </button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Movies;
