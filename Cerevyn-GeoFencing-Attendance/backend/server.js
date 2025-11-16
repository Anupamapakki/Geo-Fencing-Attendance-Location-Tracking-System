import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();
const prisma = new PrismaClient();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Geofence configuration from environment variables
const GEOFENCE = {
  lat: Number(process.env.GEOFENCE_LAT),
  lng: Number(process.env.GEOFENCE_LNG),
  radius: Number(process.env.GEOFENCE_RADIUS),
};

// Endpoint to fetch current geofence settings
app.get("/geofence", (req, res) => {
  res.json(GEOFENCE);
});

// Endpoint to record user attendance
app.post("/attendance", async (req, res) => {
  const { lat, lng } = req.body;

  try {
    await prisma.attendance.create({
      data: {
        user: "User01", // For demo purposes; replace with authenticated user
        lat,
        lng,
      },
    });

    res.json({ message: "Attendance successfully recorded." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to record attendance." });
  }
});

// Endpoint to log user movement
app.post("/movement", async (req, res) => {
  const { lat, lng } = req.body;

  try {
    await prisma.movement.create({
      data: { lat, lng },
    });

    res.json({ message: "Movement successfully logged." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to log movement." });
  }
});

// Admin endpoint to view attendance logs
app.get("/admin/logs", async (req, res) => {
  try {
    const logs = await prisma.attendance.findMany({
      orderBy: { timestamp: "desc" },
    });
    res.json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch attendance logs." });
  }
});

// Endpoint to view movement history
app.get("/movement/history", async (req, res) => {
  try {
    const movements = await prisma.movement.findMany({
      orderBy: { id: "asc" },
    });
    res.json(movements);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch movement history." });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
