const express = require("express");
const errorHandler = require("./middleware/errorHandler");

const router = express.Router();
const app = express();
// Body size limit (memory protection)
app.use(express.json({ limit: "1mb" }));

// Basic versioned route placeholder
app.use("/api/v1", require("./routes"));


app.use(errorHandler);

module.exports = app;