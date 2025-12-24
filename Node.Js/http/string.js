const http = require("http");
const port = 5000;
const server = http.createServer((req, res) => {
    res.write("Welcome to Http string server");
    res.end();
})

server.listen(port, () => {
    console.log(`Your server is running at ${port}`);
});