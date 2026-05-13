import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Simple In-memory Ads Management for Demo (Admin features)
  let ads = [
    { id: "1", title: "Global Language Expo", duration: 15, url: "https://example.com/ad1", active: true },
    { id: "2", title: "Learn Spanish in 30 Days", duration: 10, url: "https://example.com/ad2", active: true },
  ];

  app.get("/api/ads", (req, res) => {
    res.json(ads.filter(a => a.active));
  });

  app.post("/api/admin/ads", (req, res) => {
    const { title, duration, url } = req.body;
    const newAd = { id: Date.now().toString(), title, duration, url, active: true };
    ads.push(newAd);
    res.status(201).json(newAd);
  });

  app.delete("/api/admin/ads/:id", (req, res) => {
    ads = ads.map(a => a.id === req.params.id ? { ...a, active: false } : a);
    res.status(204).send();
  });

  // Socket.io Real-time Chat & Rooms
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-room", (roomId) => {
      socket.join(roomId);
      console.log(`User ${socket.id} joined room: ${roomId}`);
      socket.to(roomId).emit("user-joined", { userId: socket.id });
    });

    socket.on("send-message", (data) => {
      const { roomId, message, user } = data;
      io.to(roomId).emit("receive-message", {
        id: Date.now().toString(),
        text: message,
        sender: user,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on("typing", (data) => {
      const { roomId, user } = data;
      socket.to(roomId).emit("user-typing", { user });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
