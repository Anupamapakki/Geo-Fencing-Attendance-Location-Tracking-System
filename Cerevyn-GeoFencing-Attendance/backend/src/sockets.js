import { Server } from 'socket.io';

let ioInstance;

/**
 * Initialize Socket.IO on the given server with CORS settings
 * @param {http.Server} server 
 * @returns {Server} io instance
 */
export function initializeSocket(server) {
  ioInstance = new Server(server, { cors: { origin: '*' } });

  ioInstance.on('connection', (socket) => {
    console.log(`New socket connected: ${socket.id}`);

    // Allow socket to join admin room
    socket.on('join-admin', () => socket.join('admins'));

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return ioInstance;
}

/**
 * Broadcast location data to all connected admins
 * @param {Object} payload 
 */
export function sendLocationUpdate(payload) {
  if (!ioInstance) return;
  ioInstance.to('admins').emit('location-update', payload);
}
