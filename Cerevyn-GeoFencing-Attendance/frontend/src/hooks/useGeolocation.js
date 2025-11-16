import { useEffect, useState } from 'react';

export default function useGeolocation({ enableHighAccuracy = true } = {}) {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setError('Geolocation not supported');
      return;
    }
    const id = navigator.geolocation.watchPosition(
      (p) => setPosition({
        lat: p.coords.latitude,
        lng: p.coords.longitude,
        accuracy: p.coords.accuracy,
        timestamp: p.timestamp
      }),
      (err) => setError(err.message),
      { enableHighAccuracy, maximumAge: 3000, timeout: 10000 }
    );

    return () => navigator.geolocation.clearWatch(id);
  }, [enableHighAccuracy]);

  return { position, error };
}
