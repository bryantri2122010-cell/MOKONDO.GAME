 
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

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

app.get("/", (req, res) => {
  res.json({
    game: "MOKONDO GAME",
    status: "SERVER ONLINE"
  });
});

io.on("connection", socket => {
  console.log("Pemain terhubung:", socket.id);

  socket.on("disconnect", () => {
    console.log("Pemain keluar:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("MOKONDO SERVER berjalan di port", PORT);
});
