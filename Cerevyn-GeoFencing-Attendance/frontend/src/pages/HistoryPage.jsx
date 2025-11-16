import React, { useEffect, useState } from "react";
import axios from "axios";
import MapView from "../components/MapView";

export default function HistoryPage() {
  const [path, setPath] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/movement/history").then((res) => {
      setPath(res.data);
    });
  }, []);

  return (
    <div>
      <h2>Movement History</h2>

      <MapView
        userLocation={{}}
        geofence={null}
        historyPath={path.map((p) => [p.lat, p.lng])}
      />
    </div>
  );
}
