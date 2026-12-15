
import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState("");
    const [director, setDirector] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");
    const [duration, setDuration] = useState("");
    const [rating, setRating] = useState("");
    const [editingMovieId, setEditingMovieId] = useState(null);

    const [cinemas, setCinemas] = useState([]);
    const [showtimes, setShowtimes] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [cinemaName, setCinemaName] = useState("");
    const [cinemaLocation, setCinemaLocation] = useState("");
    const [numberOfHalls, setNumberOfHalls] = useState("");
    const [editingCinemaId, setEditingCinemaId] = useState(null);

    const [selectedMovie, setSelectedMovie] = useState("");
    const [selectedCinema, setSelectedCinema] = useState("");
    const [showtimeDate, setShowtimeDate] = useState("");
    const [showtimeTime, setShowtimeTime] = useState("");
    const [editingShowtimeId, setEditingShowtimeId] = useState(null);
    const [showtimePrice, setShowtimePrice] = useState("");
    const [availableSeats, setAvailableSeats] = useState("");
    const [users, setUsers] = useState([]);

    // ADD MOVIE
    const handleAddMovie = async (e) => {
        e.preventDefault();

        const movieData = {
            title,
            director,
            year: Number(year),
            genre,
            duration: Number(duration),
            rating: Number(rating)
        };

        try {
            if (editingMovieId) {
                await axios.put(
                    `http://localhost:4000/movies/updatemovie/${editingMovieId}`,
                    movieData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Movie updated successfully!");
                setEditingMovieId(null);

            } else {
                await axios.post(
                    "http://localhost:4000/movies/create",
                    movieData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Movie added successfully!");
            }

            setTitle("");
            setDirector("");
            setYear("");
            setGenre("");
            setDuration("");
            setRating("");

            const updatedMovies = await axios.get(
                "http://localhost:4000/movies/getallmovies"
            );

            setMovies(updatedMovies.data.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to save movie");
            console.log(error);
        }
    };

    // EDIT CINEMA
    const handleEditCinema = (cinema) => {
        setEditingCinemaId(cinema._id);
        setCinemaName(cinema.name);
        setCinemaLocation(cinema.location);
        setNumberOfHalls(cinema.numberOfHalls);
    };

    // EDIT SHOWTIME
    const handleEditShowtime = (showtime) => {
        setEditingShowtimeId(showtime._id);
        setSelectedMovie(showtime.movie._id);
        setSelectedCinema(showtime.cinema._id);
        setShowtimeDate(showtime.date);
        setShowtimeTime(showtime.time);
        setShowtimePrice(showtime.price);
        setAvailableSeats(showtime.availableSeats);
    };

    // DELETE SHOWTIME
    const handleDeleteShowtime = async (id) => {
        try {
            await axios.delete(
                `http://localhost:4000/showtimes/deleteshowtime/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert("Showtime deleted successfully!");

            const updatedShowtimes = await axios.get(
                "http://localhost:4000/showtimes/getallshowtimes"
            );

            setShowtimes(updatedShowtimes.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete showtime");
            console.log(error);
        }
    };

    // DELETE MOVIE
    const handleDeleteMovie = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this movie?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:4000/movies/deletemovie/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert("Movie deleted successfully!");

            const updatedMovies = await axios.get(
                "http://localhost:4000/movies/getallmovies"
            );

            setMovies(updatedMovies.data.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete movie");
            console.log(error);
        }
    };

    // EDIT MOVIE
    const handleEditMovie = (movie) => {
        setEditingMovieId(movie._id);
        setTitle(movie.title);
        setDirector(movie.director);
        setYear(movie.year);
        setGenre(movie.genre);
        setDuration(movie.duration);
        setRating(movie.rating);
    };

    // ADD CINEMA
    const handleAddCinema = async (e) => {
        e.preventDefault();

        try {
            if (editingCinemaId) {
                await axios.put(
                    `http://localhost:4000/cinemas/updatecinema/${editingCinemaId}`,
                    {
                        name: cinemaName,
                        location: cinemaLocation,
                        numberOfHalls: Number(numberOfHalls)
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Cinema updated successfully!");

            } else {
                await axios.post(
                    "http://localhost:4000/cinemas/create",
                    {
                        name: cinemaName,
                        location: cinemaLocation,
                        numberOfHalls: Number(numberOfHalls)
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Cinema added successfully!");
            }

            setCinemaName("");
            setCinemaLocation("");
            setNumberOfHalls("");
            setEditingCinemaId(null);

            const updatedCinemas = await axios.get(
                "http://localhost:4000/cinemas/getallcinemas"
            );

            setCinemas(updatedCinemas.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to save cinema");
            console.log(error);
        }
    };

    // ADD OR UPDATE SHOWTIME
    const handleAddShowtime = async (e) => {
        e.preventDefault();

        try {
            const showtimeData = {
                movie: selectedMovie,
                cinema: selectedCinema,
                date: showtimeDate,
                time: showtimeTime,
                price: Number(showtimePrice),
                availableSeats: Number(availableSeats)
            };

            if (editingShowtimeId) {
                await axios.put(
                    `http://localhost:4000/showtimes/updateshowtime/${editingShowtimeId}`,
                    showtimeData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Showtime updated successfully!");

            } else {
                await axios.post(
                    "http://localhost:4000/showtimes/create",
                    showtimeData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                alert("Showtime added successfully!");
            }

            setSelectedMovie("");
            setSelectedCinema("");
            setShowtimeDate("");
            setShowtimeTime("");
            setShowtimePrice("");
            setAvailableSeats("");
            setEditingShowtimeId(null);

            const updatedShowtimes = await axios.get(
                "http://localhost:4000/showtimes/getallshowtimes"
            );

            setShowtimes(updatedShowtimes.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to save showtime");
            console.log(error);
        }
    };

    // DELETE CINEMA
    const handleDeleteCinema = async (id) => {
        try {
            await axios.delete(
                `http://localhost:4000/cinemas/deletecinema/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert("Cinema deleted successfully!");

            const updatedCinemas = await axios.get(
                "http://localhost:4000/cinemas/getallcinemas"
            );

            setCinemas(updatedCinemas.data);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete cinema");
            console.log(error);
        }
    };

    // FETCH DATA
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const usersResponse = await axios.get(
                    "http://localhost:4000/auth/getallusers",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                setUsers(usersResponse.data);

            } catch (error) {
                console.log("Error fetching users:", error);
            }
        };

        fetchUsers();

        axios.get("http://localhost:4000/movies/getallmovies")
            .then((response) => {
                setMovies(response.data.data);
            })
            .catch((error) => {
                console.log("Error fetching movies:", error);
            });

        axios.get("http://localhost:4000/cinemas/getallcinemas")
            .then((response) => {
                setCinemas(response.data);
            })
            .catch((error) => {
                console.log("Error fetching cinemas:", error);
            });

        axios.get("http://localhost:4000/showtimes/getallshowtimes")
            .then((response) => {
                setShowtimes(response.data);
            })
            .catch((error) => {
                console.log("Error fetching showtimes:", error);
            });

        axios.get("http://localhost:4000/bookings/getallbookings", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then((response) => {
                setBookings(response.data);
            })
            .catch((error) => {
                console.log("Error fetching bookings:", error);
            });

    }, []);

    return (
        <div className="admin-page">

            <style>{`
                .admin-page {
                    background-color: #141414;
                    color: white;
                    min-height: 100vh;
                    padding: 40px 5%;
                    font-family: Arial, sans-serif;
                }

                .admin-page h1 {
                    color: white;
                    font-size: 32px;
                    margin-bottom: 8px;
                }

                .admin-page .admin-welcome {
                    color: #aaa;
                    margin-bottom: 35px;
                }

                .admin-section {
                    background-color: #222;
                    padding: 25px;
                    border-radius: 10px;
                    margin-bottom: 30px;
                    border: 1px solid #333;
                }

                .admin-section h2 {
                    color: white;
                    border-bottom: 2px solid #e50914;
                    padding-bottom: 12px;
                    margin-top: 0;
                }

                .admin-section h3 {
                    color: white;
                }

                .admin-section p {
                    color: #ccc;
                }

                .admin-section form {
                    margin-bottom: 25px;
                }

                .admin-section input,
                .admin-section select {
                    background-color: #333;
                    color: white;
                    border: 1px solid #555;
                    border-radius: 6px;
                    padding: 12px;
                    margin: 8px 5px;
                    outline: none;
                }

                .admin-section input:focus,
                .admin-section select:focus {
                    border-color: #e50914;
                }

                .admin-section input::placeholder {
                    color: #aaa;
                }

                .admin-section button {
                    background-color: #e50914;
                    color: white;
                    border: none;
                    padding: 10px 17px;
                    border-radius: 6px;
                    cursor: pointer;
                    margin: 6px 5px;
                    font-weight: bold;
                }

                .admin-section button:hover {
                    background-color: #b20710;
                }

                .admin-item {
                    background-color: #2b2b2b;
                    border: 1px solid #444;
                    border-radius: 8px;
                    padding: 15px 20px;
                    margin: 12px 0;
                }

                .admin-item h3 {
                    color: white;
                    margin-top: 5px;
                }

                .admin-item p {
                    color: #bbb;
                    margin: 8px 0;
                }

                @media (max-width: 600px) {
                    .admin-page {
                        padding: 25px 4%;
                    }

                    .admin-section {
                        padding: 18px;
                    }

                    .admin-section input,
                    .admin-section select {
                        width: 100%;
                        box-sizing: border-box;
                        margin: 7px 0;
                    }
                }
            `}</style>

            <h1>Admin Dashboard</h1>
            <p className="admin-welcome">
                Welcome to the CineBook Admin Panel.
            </p>

            {/* MANAGE MOVIES */}
            <div className="admin-section">
                <h2>Manage Movies</h2>
                <p>Add, update, and delete movies.</p>

                <form onSubmit={handleAddMovie}>
                    <h3>{editingMovieId ? "Update Movie" : "Add New Movie"}</h3>

                    <input
                        type="text"
                        placeholder="Movie Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Director"
                        value={director}
                        onChange={(e) => setDirector(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Release Year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Genre"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Duration (minutes)"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Rating"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {editingMovieId ? "Update Movie" : "Add Movie"}
                    </button>
                </form>

                {movies.map((movie) => (
                    <div className="admin-item" key={movie._id}>
                        <h3>{movie.title}</h3>
                        <p>Director: {movie.director}</p>
                        <p>Year: {movie.year}</p>

                        <button
                            type="button"
                            onClick={() => handleEditMovie(movie)}
                        >
                            Edit Movie
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDeleteMovie(movie._id)}
                        >
                            Delete Movie
                        </button>
                    </div>
                ))}
            </div>

            {/* MANAGE CINEMAS */}
            <div className="admin-section">
                <h2>Manage Cinemas</h2>
                <p>Manage cinema information.</p>

                <form onSubmit={handleAddCinema}>
                    <h3>{editingCinemaId ? "Update Cinema" : "Add New Cinema"}</h3>

                    <input
                        type="text"
                        placeholder="Cinema Name"
                        value={cinemaName}
                        onChange={(e) => setCinemaName(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={cinemaLocation}
                        onChange={(e) => setCinemaLocation(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Number of Halls"
                        value={numberOfHalls}
                        onChange={(e) => setNumberOfHalls(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {editingCinemaId ? "Update Cinema" : "Add Cinema"}
                    </button>
                </form>

                {cinemas.map((cinema) => (
                    <div className="admin-item" key={cinema._id}>
                        <h3>{cinema.name}</h3>
                        <p>Location: {cinema.location}</p>
                        <p>Number of Halls: {cinema.numberOfHalls}</p>

                        <button onClick={() => handleEditCinema(cinema)}>
                            Edit
                        </button>

                        <button onClick={() => handleDeleteCinema(cinema._id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            {/* MANAGE SHOWTIMES */}
            <div className="admin-section">
                <h2>Manage Showtimes</h2>
                <p>Manage movie schedules and ticket prices.</p>

                <form onSubmit={handleAddShowtime}>
                    <h3>
                        {editingShowtimeId ? "Update Showtime" : "Add New Showtime"}
                    </h3>

                    <select
                        value={selectedMovie}
                        onChange={(e) => setSelectedMovie(e.target.value)}
                        required
                    >
                        <option value="">Select Movie</option>

                        {movies.map((movie) => (
                            <option key={movie._id} value={movie._id}>
                                {movie.title}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedCinema}
                        onChange={(e) => setSelectedCinema(e.target.value)}
                        required
                    >
                        <option value="">Select Cinema</option>

                        {cinemas.map((cinema) => (
                            <option key={cinema._id} value={cinema._id}>
                                {cinema.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="date"
                        value={showtimeDate}
                        onChange={(e) => setShowtimeDate(e.target.value)}
                        required
                    />

                    <input
                        type="time"
                        value={showtimeTime}
                        onChange={(e) => setShowtimeTime(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Ticket Price"
                        value={showtimePrice}
                        onChange={(e) => setShowtimePrice(e.target.value)}
                        min="1"
                        required
                    />

                    <input
                        type="number"
                        placeholder="Available Seats"
                        value={availableSeats}
                        onChange={(e) => setAvailableSeats(e.target.value)}
                        min="1"
                        required
                    />

                    <button type="submit">
                        {editingShowtimeId ? "Update Showtime" : "Add Showtime"}
                    </button>
                </form>

                {showtimes.map((showtime) => (
                    <div className="admin-item" key={showtime._id}>
                        <h3>{showtime.movie?.title}</h3>
                        <p>Cinema: {showtime.cinema?.name}</p>
                        <p>Date: {showtime.date}</p>
                        <p>Time: {showtime.time}</p>
                        <p>Ticket Price: {showtime.price}</p>
                        <p>Available Seats: {showtime.availableSeats}</p>

                        <button
                            type="button"
                            onClick={() => handleEditShowtime(showtime)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDeleteShowtime(showtime._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            {/* MANAGE BOOKINGS */}
            <div className="admin-section">
                <h2>Manage Bookings</h2>
                <p>View and manage customer bookings.</p>

                {bookings.map((booking) => (
                    <div className="admin-item" key={booking._id}>
                        <h3>Booking ID: {booking._id}</h3>
                        <p>Customer: {booking.user?.name}</p>
                        <p>Movie: {booking.showtime?.movie?.title}</p>
                        <p>Seats: {booking.seats.join(", ")}</p>
                        <p>Total Price: {booking.totalPrice}</p>
                        <p>Status: {booking.status}</p>
                    </div>
                ))}
            </div>

            {/* MANAGE USERS */}
            <div className="admin-section">
                <h2>Manage Users</h2>
                <p>View and manage registered users.</p>

                {users.map((user) => (
                    <div className="admin-item" key={user._id}>
                        <h3>{user.name}</h3>
                        <p>Email: {user.email}</p>
                        <p>Role: {user.role}</p>

                        <button onClick={async () => {
                            const name = prompt("Enter new name:", user.name);
                            const email = prompt("Enter new email:", user.email);

                            if (name && email) {
                                await axios.put(
                                    `http://localhost:4000/auth/updateuser/${user._id}`,
                                    { name, email },
                                    {
                                        headers: {
                                            Authorization: `Bearer ${localStorage.getItem("token")}`
                                        }
                                    }
                                );

                                window.location.reload();
                            }
                        }}>
                            Edit
                        </button>

                        <button onClick={async () => {
                            if (window.confirm("Delete this user?")) {
                                await axios.delete(
                                    `http://localhost:4000/auth/deleteuser/${user._id}`,
                                    {
                                        headers: {
                                            Authorization: `Bearer ${localStorage.getItem("token")}`
                                        }
                                    }
                                );

                                window.location.reload();
                            }
                        }}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Admin;
