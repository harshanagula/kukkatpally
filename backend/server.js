require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const morgan = require("morgan");

const leadRoutes = require("./routes/leads");

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(compression());

app.use(
  cors({
    origin: "*",
    methods: ["POST", "GET"],
  })
);

app.use(
  express.json({
    limit: "2mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(morgan("tiny"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Candeur API Running",
  });
});

app.use("/api/leads", leadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Started on Port ${PORT}`);
});
