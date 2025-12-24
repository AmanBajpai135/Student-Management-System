const express = require("express");
const app = express();
require("dotenv").config();
const port = process.env.PORT;
require("./db.js");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const stdRouters = require("./studentRouters/stdRouters.js");
app.use("/students", stdRouters);

app.listen(port, () => {
    console.log(`Your App is running at ${port}`);
});