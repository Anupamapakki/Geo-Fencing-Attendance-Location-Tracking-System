import prisma from "../db.js";
import { haversineDistance } from "../utils/haversine.js";
import aiCheck from "../middleware/mlCheck.js";

export const markAttendance = async (req, res) => {
  try {
    const { name, lat, lng, accuracy, tzOffset, prev } = req.body;

    const campus = {
      lat: 12.9716,
      lng: 77.5946,
      radius: 200,
    };

    // Distance calculation
    const dist = haversineDistance(lat, lng, campus.lat, campus.lng);

    // Geofence check
    const status = dist <= campus.radius ? "PRESENT" : "OUTSIDE";

    // AI spoof detection
    const ai_flag = aiCheck({ lat, lng, accuracy, tzOffset, prev });

    // Save in Supabase PostgreSQL
    const record = await prisma.attendance.create({
      data: {
        name,
        lat,
        lng,
        status,
        ai_flag,
        accuracy,
        tzOffset,
        createdAt: new Date()
      },
    });

    return res.json({
      success: true,
      status,
      dist: Math.round(dist),
      ai_flag,
      record: {
        ...record,
        createdAt: record.createdAt.toISOString(), // ensures valid string
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const getLogs = async (req, res) => {
  try {
    
    const formattedLogs = logs.map(log => ({
      ...log,
      createdAt: log.createdAt.toISOString(),
    }));
    
    res.json(formattedLogs);
  } catch (err) {
    res.status(500).json({ error: "Log fetch failed" });
  }
};
