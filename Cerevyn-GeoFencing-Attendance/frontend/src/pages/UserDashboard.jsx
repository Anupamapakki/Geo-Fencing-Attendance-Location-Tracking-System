import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Container,
  Fab,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Person,
  LocationOn,
  History,
  Notifications,
  ShoppingBag,
  Favorite,
  CheckCircle,
  Schedule,
  Error
} from '@mui/icons-material';
import useGeolocation from '../hooks/useGeolocation';
import MapView from '../components/MapView';
import AttendanceForm from '../components/AttendanceForm';
import { api } from '../api';

export default function UserDashboard() {
  const { position: userPos } = useGeolocation();
  const [campus, setCampus] = useState(null);
  const [logs, setLogs] = useState([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    api.get('/attendance/geofence').then(r => setCampus(r.data)).catch(() => {
      setCampus({ lat: 12.9716, lng: 77.5946, radiusM: 200 });
    });
    loadLogs();
  }, []);

  useEffect(() => {
    if (!userPos) return;
    api.post('/attendance', { 
      name: 'Guest', 
      lat: userPos.lat, 
      lng: userPos.lng, 
      accuracy: userPos.accuracy, 
      tzOffset: new Date().getTimezoneOffset(), 
      prev: null 
    })
      .then(r => {
        if (r.data && r.data.record) setLogs(prev => [r.data.record, ...prev]);
      })
      .catch(e => console.error(e));
  }, [userPos]);

  function loadLogs() {
    api.get('/attendance/logs?limit=100').then(r => setLogs(r.data)).catch(e => console.error(e));
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'CHECK_IN':
        return <CheckCircle color="success" />;
      case 'CHECK_OUT':
        return <Schedule color="primary" />;
      default:
        return <Error color="warning" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CHECK_IN':
        return 'success';
      case 'CHECK_OUT':
        return 'primary';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f6', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar 
        position="static" 
        elevation={0}
        sx={{ 
          bgcolor: 'white', 
          color: 'black',
          borderBottom: '1px solid #eaeaec'
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold',
              color: '#ff3f6c'
            }}
          >
            Smart Attendance
          </Typography>
          
         
          
          
          
          <IconButton sx={{ mr: 2 }}>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          
          <Avatar sx={{ bgcolor: '#ff3f6c' }}>
            <Person />
          </Avatar>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Main Content - Left Side */}
          <Grid item xs={12} lg={8}>
            <Grid container spacing={3}>
              {/* Welcome Card */}
              <Grid item xs={12}>
                <Card 
                  elevation={0}
                  sx={{
                    background: 'linear-gradient(135deg, #ff3f6c 0%, #ff6b3f 100%)',
                    color: 'white',
                    borderRadius: 2
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Welcome back, Student! 👋
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      {userPos ? 
                        `You're currently at location (${userPos.lat.toFixed(4)}, ${userPos.lng.toFixed(4)})` : 
                        'Getting your location...'}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {/* Map Section */}
              <Grid item xs={12}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    border: '1px solid #eaeaec'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOn color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      Campus Location
                    </Typography>
                  </Box>
                  <Box sx={{ height: 400, borderRadius: 1, overflow: 'hidden' }}>
                    <MapView campus={campus} logs={logs} userPos={userPos} />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Grid>

          {/* Sidebar - Right Side */}
          <Grid item xs={12} lg={4}>
            <Grid container spacing={3}>
              {/* Attendance Form */}
              <Grid item xs={12}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    border: '1px solid #eaeaec'
                  }}
                >
                  <AttendanceForm 
                    user={{ name: 'Guest' }} 
                    userPos={userPos} 
                    campus={campus} 
                    onNewRecord={(r) => setLogs(prev => [r, ...prev])} 
                  />
                </Paper>
              </Grid>

              {/* Recent Activity */}
              <Grid item xs={12}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    border: '1px solid #eaeaec'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <History color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      Recent Activity
                    </Typography>
                  </Box>
                  
                  <List sx={{ maxHeight: 400, overflow: 'auto' }}>
                    {logs.map((log, index) => (
                      <React.Fragment key={log.id || log.createdAt}>
                        <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                          <ListItemAvatar>
                            <Avatar sx={{ bgcolor: '#f5f5f6' }}>
                              {getStatusIcon(log.status)}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                  {log.name || 'Guest'}
                                </Typography>
                                <Chip
                                  label={log.status || 'LOG'}
                                  size="small"
                                  color={getStatusColor(log.status)}
                                  variant="outlined"
                                />
                              </Box>
                            }
                            secondary={
                              <Typography variant="body2" color="text.secondary">
                                {new Date(log.createdAt).toLocaleString()}
                              </Typography>
                            }
                          />
                        </ListItem>
                        {index < logs.length - 1 && <Divider variant="inset" component="li" />}
                      </React.Fragment>
                    ))}
                  </List>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Floating Action Button for Mobile */}
      {isMobile && (
        <Fab
          color="primary"
          aria-label="check-in"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            bgcolor: '#ff3f6c',
            '&:hover': {
              bgcolor: '#e0355a'
            }
          }}
        >
          <LocationOn />
        </Fab>
      )}
    </Box>
  );
}