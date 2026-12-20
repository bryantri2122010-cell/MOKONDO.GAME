 
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { setupSocket } = require("./socket");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

setupSocket(io);

app.get("/", (req, res) => {
  res.json({
    game: "MOKONDO GAME",
    status: "SERVER ONLINE",
    version: "1.0.0"
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("MOKONDO SERVER aktif:", PORT);
});
