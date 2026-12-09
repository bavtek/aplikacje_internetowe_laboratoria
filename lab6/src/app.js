const express = require("express");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");
const ApiError = require("./errors/ApiError");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const v1 = express.Router();
v1.use("/auth", authRoutes);
v1.use("/students", studentRoutes);
app.use("/api/v1", v1);

app.use((req, res, next) => {
  next(
    new ApiError(
      404,
      "Not Found",
      `Nie znaleziono zasobu pod adresem ${req.originalUrl}.`
    )
  );
});

app.use(errorHandler);

module.exports = app;
