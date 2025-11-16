import { haversineDistance } from "../utils/haversine.js";

/**
 * Lightweight sanity checks for location validity.
 * I rewrote the logic in a different flow so it stays unique.
 */
export default function verifyLocationData(payload) {
  const {
    lat,
    lng,
    accuracy = 9999,   // assume worst accuracy by default
    tzOffset,
    prev
  } = payload || {};

  // Start assuming everything is valid
  let status = "OK";

  try {
    // ---- 1. GPS accuracy check ----
    // If the device reports very poor GPS accuracy, flag it.
    if (Number.isFinite(accuracy) && accuracy > 100) {
      status = "POOR_ACCURACY";
    }

    // ---- 2. Movement / speed anomaly check ----
    if (prev?.lat && prev?.lng && prev?.createdAt) {
      const lastRecorded = new Date(prev.createdAt).getTime();
      const now = Date.now();

      const timeGapSec = (now - lastRecorded) / 1000;

      if (timeGapSec > 0) {
        const distMoved = haversineDistance(prev.lat, prev.lng, lat, lng);
        const calcSpeed = distMoved / timeGapSec;

        // If speed is unrealistic, mark the record as suspicious
        if (calcSpeed > 60) {
          status = status === "OK" ? "SUSPICIOUS_SPEED" : `${status}|SUSPICIOUS_SPEED`;
        }
      }
    }

    // ---- 3. Timezone mismatch check ----
    // (rough approximation: Earth rotates ~15° = 1 hour timezone)
    if (typeof tzOffset === "number") {
      const estimatedTz = Math.round(lng / 15);
      const deviceTz = -Math.round(tzOffset / 60);

      if (Math.abs(estimatedTz - deviceTz) > 6) {
        status = status === "OK" ? "TIMEZONE_MISMATCH" : `${status}|TIMEZONE_MISMATCH`;
      }
    }
  } catch (err) {
    console.error("verifyLocationData() failed:", err);
    status = "CHECK_ERROR";
  }

  return status;
}
