const express = require("express");
const dotenv = require("dotenv");
const colors = require("colors");
const connectDB = require("./config/db.js");
//dot config
dotenv.config();
//mongodb connection
connectDB();

//server setup
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("welcome to backend");
});

//port
const PORT = 9000;
app.listen(PORT, () => {
  console.log(`server running on ${PORT}`.bgCyan);
});
