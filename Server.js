require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

const authMiddleware = require("./middlewares/authMiddleware");

const createDb = require("./config/db");
createDb();

// middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use("/uploads", express.static("uploads"));

// logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

const authRouter = require("./routes/auth");

app.use("/auth", authRouter);

const issueRouter = require("./routes/issues");
app.use("/issues", issueRouter);



app.get("/", (req, res) => {
  res.json({ message: "Hello Express" });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});
