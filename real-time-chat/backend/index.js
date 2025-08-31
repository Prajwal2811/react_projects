const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB, sequelize } = require("./config/db");
const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/messages");
const Message = require("./models/Message");
const User = require("./models/User");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

sequelize.sync(); // create tables if not exist

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("joinChat", (chatId) => socket.join(chatId));

  socket.on("sendMessage", async ({ chatId, sender, content }) => {
    const msg = await Message.create({ chatId, senderId: sender, content });
    const populatedMsg = await Message.findByPk(msg.id, {
        include: { model: User, as: "sender", attributes: ["id","username"] }
    });
    io.to(chatId).emit("newMessage", populatedMsg);
});


  socket.on("disconnect", () => console.log("Client disconnected"));
});

server.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
