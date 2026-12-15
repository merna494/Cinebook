require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const connection = require("./database");
const movieRouter = require('./Routers/movie');
const authRouter = require('./Routers/auth');
const cinemaRouter = require('./Routers/cinema');
const showtimeRouter = require("./Routers/showtime");
const bookingRouter = require("./Routers/booking");
const port = 4000;
connection();
app.use(cors());

app.use(express.json());
app.use('/movies', movieRouter);
app.use('/auth', authRouter);
app.use('/cinemas', cinemaRouter);
app.use("/showtimes", showtimeRouter);
app.use("/bookings", bookingRouter);
app.get('/', (req, res) => {
  res.send('Server now runing side runing....');
});



app.listen(port, () => {
  console.log('Connecting to server......');
  console.log(`Server now listening on port ${port}`);
  console.log(`Now you can run localhost:${port} and see a message`);
});
