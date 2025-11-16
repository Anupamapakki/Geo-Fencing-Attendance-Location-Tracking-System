import React from "react";
import { Circle } from "react-leaflet";

export default function GeofenceCircle({ geofence }) {
  // Do not render if geofence data is missing
  if (!geofence) return null;

  return (
    <Circle
      center={[geofence.lat, geofence.lng]}
      radius={geofence.radius || geofence.radiusM || 200} // fallback radius
      pathOptions={{ color: "blue", fillOpacity: 0.2 }}
    />
  );
}
