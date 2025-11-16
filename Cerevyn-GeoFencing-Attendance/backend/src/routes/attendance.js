import express from 'express';
import { prisma } from '../lib/prisma.js';
import { haversineDistance } from '../utils/haversine.js';
import aiCheck from '../middleware/aiCheck.js';
import { broadcastLocation } from '../sockets.js';

const router = express.Router();

// Retrieve the currently active geofence, or create a default one if none exists
async function fetchActiveGeofence() {
  let fence = await prisma.geofence.findFirst({ where: { isActive: true } });
  if (!fence) {
    fence = await prisma.geofence.create({
      data: { name: 'Default Campus', lat: 12.9716, lng: 77.5946, radiusM: 200 }
    });
  }
  return fence;
}

// Endpoint to log user location and mark attendance
router.post('/', async (req, res) => {
  try {
    const { name = 'Guest', lat, lng, accuracy, tzOffset, prev } = req.body;

    // Validate coordinates
    if (typeof lat !== 'number' || typeof lng !== 'number') {
      return res.status(400).json({ error: 'invalid_coordinates' });
    }

    // Find or create a user (for demo purposes; replace with auth ID in production)
    let user = await prisma.user.findUnique({ where: { name } });
    if (!user) user = await prisma.user.create({ data: { name } });

    const fence = await fetchActiveGeofence();
    const distance = haversineDistance(lat, lng, fence.lat, fence.lng);
    const status = distance <= fence.radiusM ? 'PRESENT' : 'OUTSIDE';
    const ai_flag = aiCheck({ lat, lng, accuracy, tzOffset, prev });

    // Save location log regardless of geofence status
    const locationLog = await prisma.locationLog.create({
      data: { userId: user.id, lat, lng, accuracy: accuracy ?? null }
    });

    let attendanceRecord = null;
    if (status === 'PRESENT') {
      attendanceRecord = await prisma.attendance.create({
        data: { userId: user.id, lat, lng, status, ai_flag, accuracy: accuracy ?? null, tzOffset: tzOffset ?? null, dist: distance }
      });
    }

    const payload = {
      userId: user.id,
      name: user.name,
      lat,
      lng,
      status,
      ai_flag,
      dist: distance,
      createdAt: new Date().toISOString(),
      attendanceId: attendanceRecord ? attendanceRecord.id : null
    };

    broadcastLocation(payload);

    return res.json({
      ok: true,
      status,
      dist: Math.round(distance),
      ai_flag,
      record: attendanceRecord || locationLog
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'server_error' });
  }
});

// Fetch recent attendance records
router.get('/logs', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit || '200', 10);
    const logs = await prisma.attendance.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: { user: true }
    });

    const formattedLogs = logs.map(log => ({
      ...log,
      createdAt: log.createdAt.toISOString(),
      name: log.user?.name || null
    }));

    res.json(formattedLogs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'failed_fetch' });
  }
});

// Fetch recent location logs
router.get('/location-logs', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit || '500', 10);
    const logs = await prisma.locationLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: { user: true }
    });

    const formattedLogs = logs.map(log => ({
      ...log,
      createdAt: log.createdAt.toISOString(),
      name: log.user?.name || null
    }));

    res.json(formattedLogs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'failed_fetch' });
  }
});

export default router;
