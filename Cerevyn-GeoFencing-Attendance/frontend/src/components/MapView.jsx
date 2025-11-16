import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icons for Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

export default function MapView({ campus, logs = [], userPos }) {
  // Determine map center: campus > user position > default coordinates
  const mapCenter = campus
    ? [campus.lat, campus.lng]
    : userPos
    ? [userPos.lat, userPos.lng]
    : [12.9716, 77.5946];

  const logPath = logs.map(entry => [entry.lat, entry.lng]);

  return (
    <div style={{ height: '100%', minHeight: 360 }}>
      <MapContainer center={mapCenter} zoom={16} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Draw geofence circle */}
        {campus && (
          <Circle
            center={[campus.lat, campus.lng]}
            radius={campus.radiusM || campus.radius || 200}
            pathOptions={{ color: '#ff3f6c', fillOpacity: 0.12 }}
          />
        )}

        {/* Show user position */}
        {userPos && (
          <Marker position={[userPos.lat, userPos.lng]}>
            <Popup>
              You are here (accuracy {Math.round(userPos.accuracy || 0)} m)
            </Popup>
          </Marker>
        )}

        {/* Display recent logs */}
        {logs.slice(0, 200).map(entry => (
          <Marker
            key={entry.id || `${entry.lat}-${entry.lng}-${entry.createdAt}`}
            position={[entry.lat, entry.lng]}
          >
            <Popup>
              <div>
                <strong>{entry.name}</strong>
                <br />
                {entry.status} • {new Date(entry.createdAt).toLocaleString()}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Draw path connecting logs */}
        {logPath.length > 1 && <Polyline positions={logPath} />}
      </MapContainer>
    </div>
  );
}
