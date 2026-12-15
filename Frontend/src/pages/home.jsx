
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: "85vh",
            backgroundImage: `
                linear-gradient(
                    to right,
                    rgba(0,0,0,0.95),
                    rgba(0,0,0,0.65),
                    rgba(0,0,0,0.15)
                ),
                url('/cinema-background.jpg')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            display: "flex",
            alignItems: "center",
            padding: "50px",
            boxSizing: "border-box",
            color: "white"
        }}>

            <div style={{ maxWidth: "600px" }}>

                <p style={{
                    color: "#e50914",
                    fontSize: "18px",
                    letterSpacing: "4px",
                    fontWeight: "bold"
                }}>
                    WELCOME TO THE CINEMA
                </p>

                <h1 style={{
                    fontSize: "55px",
                    lineHeight: "1.15",
                    margin: "15px 0",
                    color: "white"
                }}>
                    Welcome to
                    <br />
                    <span style={{ color: "#e50914" }}>
                        CineBook 🎬
                    </span>
                </h1>

                <h2 style={{
                    fontSize: "27px",
                    marginBottom: "15px"
                }}>
                    Your Movie Night Starts Here
                </h2>

                <p style={{
                    color: "#dddddd",
                    fontSize: "18px",
                    lineHeight: "1.7"
                }}>
                    Discover amazing movies, choose your favorite seats,
                    and enjoy an unforgettable cinema experience.
                </p>

                <button
                    onClick={() => navigate("/movies")}
                    style={{
                        backgroundColor: "#e50914",
                        color: "white",
                        border: "none",
                        padding: "16px 35px",
                        borderRadius: "30px",
                        fontSize: "17px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        marginTop: "20px"
                    }}
                >
                    Explore Movies →
                </button>

            </div>
        </div>
    );
}

export default Home;
