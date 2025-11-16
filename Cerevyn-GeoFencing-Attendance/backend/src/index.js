import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import attendanceRoutes from './routes/attendance.js';
import { initSocket } from './sockets.js';
import { prisma } from './lib/prisma.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use('/api/attendance', attendanceRoutes);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, async () => {
  console.log(`Backend listening on ${PORT}`);
  try {
    await prisma.$connect();
    console.log('DB connected');
  } catch (e) {
    console.error('DB connect failed', e);
  }
});
