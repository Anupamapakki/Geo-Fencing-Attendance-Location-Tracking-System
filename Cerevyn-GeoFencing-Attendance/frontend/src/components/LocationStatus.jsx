import React from "react";
import { Chip } from "@mui/material";

export default function LocationStatus({ isInside }) {
  return (
    <Chip
      label={isInside ? "Within Geofence" : "Outside Geofence"}
      color={isInside ? "success" : "error"}
      sx={{ mb: 1 }} // using MUI's sx prop for margin
    />
  );
}
