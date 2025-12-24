const express = require("express")
require("dotenv").config();
const port = process.env.PORT;
const app = express();

app.get("/hello", (req, res) => {
    res.send("Welcome to Home");
});

app.listen(port, () => {
    console.log(`Your app is running at ${port}`);
});