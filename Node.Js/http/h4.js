const http = require("http");
require("dotenv").config();
const port = process.env.PORT;

const server = http.createServer((req, res) => {
    if(req.url == "/") {
        res.write("Welcome to Home Page");
        res.end();
    } else if (req.url == "/about") {
        res.write("Welcome to About Page");
        res.end();
    } else if (req.url == "/contact") {
        res.write("Welcome to Contact Page");
        res.end();
    } else {
        res.write("Invalid Page - 404");
        res.end();
    }
});

server.listen(port, () => {
    console.log(`Your server is running at ${port}`);
});