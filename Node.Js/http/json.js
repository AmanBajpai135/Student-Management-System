const http = require("http");
require("dotenv").config();

const port = process.env.PORT;

const server = http.createServer((req, res) => {
    const data = {
        name: "Aman",
        city: "Ahmedabad",
        state: "GUjarat",
        company: "CreArt",
    };
    res.writeHead(200, {"Content-Type": "application/json"});
    res.write(JSON.stringify(data));
    res.end();
});

server.listen(port, () => {
    console.log(`The server is runnig at ${port}`);
});