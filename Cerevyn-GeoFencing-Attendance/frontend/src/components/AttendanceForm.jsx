import React, { useState } from 'react';
import { Button, Snackbar, Alert, Typography } from '@mui/material';
import { api } from '../api';
import { haversine } from '../utils/haversine';

export default function AttendanceForm({ user, userPos, campus, onNewRecord }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const isInsideGeofence = userPos && campus
    ? haversine(userPos.lat, userPos.lng, campus.lat, campus.lng) <= (campus.radiusM || campus.radius || 200)
    : false;

  const handleAttendance = async () => {
    if (!userPos) {
      setSnackbar({ open: true, message: 'Current location unavailable', severity: 'error' });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: user?.name || 'Guest',
        lat: userPos.lat,
        lng: userPos.lng,
        accuracy: userPos.accuracy,
        tzOffset: new Date().getTimezoneOffset(),
        prev: null
      };

      const res = await api.post('/attendance', payload);

      setSnackbar({
        open: true,
        message: `Status: ${res.data.status} • AI Check: ${res.data.ai_flag}`,
        severity: res.data.status === 'PRESENT' ? 'success' : 'warning'
      });

      if (onNewRecord && res.data.record) {
        onNewRecord(res.data.record);
      }
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: 'Failed to mark attendance. Please try again.',
        severity: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Typography variant="body2" sx={{ mb: 1 }}>
        {isInsideGeofence ? 'You are within the geofence' : 'You are outside the geofence'}
      </Typography>

      <Button
        variant="contained"
        color={isInsideGeofence ? 'primary' : 'error'}
        onClick={handleAttendance}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Mark Attendance'}
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
