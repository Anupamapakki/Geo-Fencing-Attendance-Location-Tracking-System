export default function useGeofenceCheck(userLocation, geofence) {
    if (!userLocation.lat || !geofence) return false;
  
    const R = 6371e3;
  
    const lat1 = userLocation.lat * (Math.PI / 180);
    const lat2 = geofence.lat * (Math.PI / 180);
    const dLat = (geofence.lat - userLocation.lat) * (Math.PI / 180);
    const dLon = (geofence.lng - userLocation.lng) * (Math.PI / 180);
  
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
    const distance = R * c;
  
    return distance <= geofence.radius;
  }
  