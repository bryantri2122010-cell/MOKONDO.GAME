 
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { setupSocket } = require("./socket");

const app = express();
const server = http.createServer(app);

app.disable("x-powered-by");

app.use(cors({
  origin: "*",
  methods: ["GET", "POST"]
}));

app.use(express.json({
  limit: "20kb"
}));

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },
  pingInterval: 25000,
  pingTimeout: 20000,
  maxHttpBufferSize: 1e6
});

setupSocket(io);

app.get("/", (req, res) => {
  res.json({
    game: "MOKONDO GAME",
    status: "SERVER ONLINE",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    game: "MOKONDO GAME",
    players: io.engine.clientsCount,
    uptime: Math.floor(process.uptime())
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint tidak ditemukan"
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("MOKONDO SERVER aktif:", PORT);
});

process.on("SIGTERM", () => {
  console.log("Server sedang dimatikan...");

  io.close(() => {
    server.close();
  });
});
