import dotenv from 'dotenv';
dotenv.config();
import { prisma } from './lib/prisma.js';

// Seed the database with a default geofence if it doesn't exist
async function seedDefaultGeofence() {
  try {
    await prisma.geofence.upsert({
      where: { id: 'default-geofence' },
      update: {},
      create: {
        id: 'default-geofence',
        name: 'Default Campus',
        lat: 12.9716,
        lng: 77.5946,
        radiusM: 200,
        isActive: true
      }
    });

    console.log('Default geofence successfully seeded.');
  } catch (error) {
    console.error('Error seeding default geofence:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seedDefaultGeofence();
