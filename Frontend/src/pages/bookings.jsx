
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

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

function Bookings() {
    const [bookings, setBookings] = useState([]);
    const [showtimes, setShowtimes] = useState([]);
    const [selectedShowtime, setSelectedShowtime] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);

    const location = useLocation();
    const selectedMovie = location.state?.movie;

    const filteredShowtimes = showtimes.filter(
        (showtime) =>
            String(showtime.movie?._id) === String(selectedMovie?._id)
    );

    const totalPrice = selectedSeats.length * (selectedShowtime?.price || 0);

    const handleBooking = async () => {
        if (!selectedShowtime || selectedSeats.length === 0) {
            alert("Please select a showtime and at least one seat.");
            return;
        }

        try {
            await axios.post(
                "http://localhost:4000/bookings/create",
                {
                    showtime: selectedShowtime._id,
                    seats: selectedSeats,
                    totalPrice: totalPrice
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert("Booking confirmed successfully!");

            setSelectedSeats([]);
            setSelectedShowtime(null);

            const response = await axios.get(
                "http://localhost:4000/bookings/getallbookings",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            setBookings(response.data);

            const showtimeResponse = await axios.get(
                "http://localhost:4000/showtimes/getallshowtimes"
            );

            setShowtimes(showtimeResponse.data);

        } catch (error) {
            alert(error.response?.data?.message || "Booking failed");
            console.log(error);
        }
    };
    const handleCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
        await axios.delete(
            `http://localhost:4000/bookings/deletebooking/${bookingId}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        alert("Booking cancelled successfully!");

        const response = await axios.get(
            "http://localhost:4000/bookings/getallbookings",
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        setBookings(response.data);

        const showtimeResponse = await axios.get(
            "http://localhost:4000/showtimes/getallshowtimes"
        );

        setShowtimes(showtimeResponse.data);
        if (selectedShowtime) {
    const updatedShowtime = showtimeResponse.data.find(
        (showtime) => showtime._id === selectedShowtime._id
    );

    if (updatedShowtime) {
        setSelectedShowtime(updatedShowtime);
    }
}

    } catch (error) {
        alert(error.response?.data?.message || "Could not cancel booking");
        console.log(error);
    }
};
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:4000/bookings/getallbookings",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

               
                setBookings(response.data);

            } catch (error) {
                console.log(error);
            }
        };

        fetchBookings();
    }, []);

    useEffect(() => {
        axios.get("http://localhost:4000/showtimes/getallshowtimes")
            .then((response) => {
                setShowtimes(response.data);
            })
            .catch((error) => {
                console.log("Error fetching showtimes:", error);
            });
    }, []);

    const cardStyle = {
        backgroundColor: "#222",
        padding: "25px",
        borderRadius: "12px",
        marginBottom: "20px",
        border: "1px solid #383838"
    };

    const buttonStyle = {
        backgroundColor: "#e50914",
        color: "white",
        border: "none",
        padding: "12px 20px",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        marginTop: "10px"
    };

    const headingStyle = {
        color: "#e50914",
        marginBottom: "20px"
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
                color: "#e50914",
                textAlign: "center",
                fontSize: "36px"
            }}>
                My Bookings 🎬
            </h1>

            <p style={{
                textAlign: "center",
                color: "#bbb",
                marginBottom: "40px"
            }}>
                View and manage your movie bookings.
            </p>

            {selectedMovie && (
                <div style={{ marginBottom: "50px" }}>

                    <div style={cardStyle}>
                        <img
                            src={getPoster(selectedMovie.title)}
                            alt={selectedMovie.title}
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                            style={{
                                width: "180px",
                                height: "270px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                display: "block",
                                margin: "0 auto 20px"
                            }}
                        />

                        <h2 style={headingStyle}>
                            Booking: {selectedMovie.title}
                        </h2>

                        <p>Director: {selectedMovie.director}</p>
                        <p>Genre: {selectedMovie.genre}</p>
                    </div>

                    <h2 style={headingStyle}>Available Showtimes</h2>

                    {filteredShowtimes.length === 0 ? (
                        <p style={{ color: "#bbb" }}>
                            No showtimes available for this movie.
                        </p>
                    ) : (
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                            gap: "20px"
                        }}>
                            {filteredShowtimes.map((showtime) => (
                                <div
                                    key={showtime._id}
                                    style={{
                                        ...cardStyle,
                                        border: selectedShowtime?._id === showtime._id
                                            ? "2px solid #e50914"
                                            : "1px solid #383838"
                                    }}
                                >
                                    <h3>{showtime.cinema?.name}</h3>
                                    <p>Date: {showtime.date}</p>
                                    <p>Time: {showtime.time}</p>
                                    <p>Ticket Price: {showtime.price} EGP</p>
                                    <p>Available Seats: {showtime.availableSeats}</p>

                                    <button
                                        style={buttonStyle}
                                        onClick={() => {
                                            setSelectedShowtime(showtime);
                                            setSelectedSeats([]);
                                        }}
                                    >
                                        Select Showtime
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {selectedShowtime && (
                        <div style={{
                            ...cardStyle,
                            marginTop: "30px"
                        }}>
                            <h2 style={headingStyle}>Select Your Seats</h2>

                            <p>Cinema: {selectedShowtime.cinema?.name}</p>
                            <p>Date: {selectedShowtime.date}</p>
                            <p>Time: {selectedShowtime.time}</p>
                            <p>Ticket Price: {selectedShowtime.price} EGP</p>
                            <p>Available Seats: {selectedShowtime.availableSeats}</p>

                            <div style={{
                                backgroundColor: "#444",
                                padding: "8px",
                                textAlign: "center",
                                borderRadius: "6px",
                                margin: "25px 0",
                                color: "#ddd",
                                letterSpacing: "3px"
                            }}>
                                SCREEN
                            </div>

                            <div style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: "8px",
                                marginBottom: "25px"
                            }}>
                                {Array.from(
                                    { length: selectedShowtime.availableSeats },
                                    (_, index) => {
                                        const seat = `Seat ${index + 1}`;
                                        const isSelected = selectedSeats.includes(seat);

                                        return (
                                            <button
                                                key={index}
                                                onClick={() => {
                                                    if (isSelected) {
                                                        setSelectedSeats(
                                                            selectedSeats.filter((s) => s !== seat)
                                                        );
                                                    } else {
                                                        setSelectedSeats([...selectedSeats, seat]);
                                                    }
                                                }}
                                                style={{
                                                    width: "65px",
                                                    padding: "9px 3px",
                                                    fontSize: "11px",
                                                    border: "none",
                                                    borderRadius: "5px",
                                                    cursor: "pointer",
                                                    backgroundColor: isSelected ? "#e50914" : "#444",
                                                    color: "white"
                                                }}
                                            >
                                                {seat}
                                            </button>
                                        );
                                    }
                                )}
                            </div>

                            <p>
                                Selected Seats: {selectedSeats.length > 0
                                    ? selectedSeats.join(", ")
                                    : "None"}
                            </p>

                            <p>Number of Seats: {selectedSeats.length}</p>

                            <h2 style={{
                                color: "#e50914",
                                marginTop: "20px"
                            }}>
                                Total Price: {totalPrice} EGP
                            </h2>

                            <button
                                onClick={handleBooking}
                                style={{
                                    ...buttonStyle,
                                    width: "100%",
                                    padding: "15px",
                                    fontSize: "17px"
                                }}
                            >
                                Confirm Booking
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div style={{
                borderTop: "2px solid #e50914",
                paddingTop: "30px"
            }}>
                <h2 style={headingStyle}>My Previous Bookings</h2>

                {bookings.length === 0 ? (
                    <p style={{ color: "#bbb" }}>
                        You don't have any bookings yet.
                    </p>
                ) : (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "20px"
                    }}>
                        {bookings.map((booking) => {
                            

                            const movieTitle = booking.showtime?.movie?.title;

                            return (
                                <div key={booking._id} style={cardStyle}>

                                    <img
                                        src={getPoster(movieTitle)}
                                        alt={movieTitle || "Movie poster"}
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                        style={{
                                            width: "120px",
                                            height: "180px",
                                            objectFit: "cover",
                                            borderRadius: "8px",
                                            marginBottom: "15px"
                                        }}
                                    />

                                    <h3 style={{ color: "#e50914" }}>
                                        {movieTitle || "Movie information unavailable"}
                                    </h3>

                                    <p>Date: {booking.showtime?.date}</p>
                                    <p>Time: {booking.showtime?.time}</p>
                                    <p>Seats: {booking.seats.join(", ")}</p>
                                    <p>Total Price: {booking.totalPrice} EGP</p>

                                    <p>
                                        Status:{" "}
                                        <span style={{ color: "#4caf50" }}>
                                            {booking.status}
                                        </span>
                                    </p>
                                    <button
                                        onClick={() => handleCancelBooking(booking._id)}
                                             style={{
                                                      ...buttonStyle,
                                                      backgroundColor: "#555",
                                                      width: "100%"
                                                    }}
                                
                                                      >
                                       Cancel Booking
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

        </div>
    );
}

export default Bookings;
