import React from "react";

export default function LogsTable({ logs }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Attendance & Location Logs</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>User</th>
            <th>Status</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>AI Check</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={index}>
              <td>{log.name}</td>
              <td>{log.status}</td>
              <td>{log.lat}</td>
              <td>{log.lng}</td>
              <td>{log.ai_flag}</td>
              <td>{log.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
