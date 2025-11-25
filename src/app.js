const express = require("express");
const app = express();
const router = require("./routes/userRoutes");
const cors = require('cors')
require("dotenv").config();



app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://flexora-frontend.netlify.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.options("*", cors());


app.use(express.json());

app.use("/api", router);

module.exports = app;
