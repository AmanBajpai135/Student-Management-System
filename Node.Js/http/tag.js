const http = require("http");
const port = 5000;

const server = http.createServer((req, res) => {
    res.write("<h1>Welcome to Http server</h1>");
    res.end();
});

server.listen(port, () => {
    console.log(`Your server is running at ${port}`);
});