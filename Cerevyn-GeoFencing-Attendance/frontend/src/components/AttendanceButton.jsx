import React from "react";
import { Button } from "@mui/material";
import axios from "axios";

export default function AttendanceButton({ isInside, location }) {
  const markAttendance = async () => {
    if (!isInside) {
      window.alert("You are outside the designated area. Attendance cannot be recorded.");
      return;
    }

    try {
      const { data } = await axios.post("http://localhost:3000/attendance", {
        lat: location.lat,
        lng: location.lng,
      });

      window.alert(data.message || "Attendance recorded successfully.");
    } catch (error) {
      console.error(error);
      window.alert("Failed to record attendance. Please try again.");
    }
  };

  return (
    <Button
      variant="contained"
      color={isInside ? "success" : "error"}
      onClick={markAttendance}
    >
      Mark Attendance
    </Button>
  );
}
