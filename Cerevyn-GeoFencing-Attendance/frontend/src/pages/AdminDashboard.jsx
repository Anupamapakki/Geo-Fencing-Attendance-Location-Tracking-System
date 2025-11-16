import { MapContainer, TileLayer, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";

// Material UI Imports
import {
  Container,
  Typography,
  AppBar,
  Toolbar,
  Box,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";

// Styled components for the Myntra Pink theme
const MyntraAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  color: theme.palette.text.primary,
  boxShadow: theme.shadows[2], // Equivalent to Tailwind shadow-md
}));

const MyntraCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius * 2, // Rounded corners
  boxShadow: theme.shadows[5], // Equivalent to Tailwind shadow-lg
  minHeight: 400, // Ensure cards look balanced
}));

const MyntraBackground = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: "#fbe4e7", // A custom light pink shade close to Myntra's background
  padding: theme.spacing(4, 0),
}));

export default function AdminDashboard() {
  const [logs, setLogs] = useState([]);

  // Default Geo-Fencing settings (Bangalore, India)
  const center = [12.9716, 77.5946];
  const radius = 300;

  useEffect(() => {
    // Note: In a real-world MUI app, loading state should be handled
    fetch("http://localhost:5000/admin/logs")
      .then((res) => res.json())
      .then((data) => setLogs(data.logs || []));
  }, []);

  return (
    <>
      {/* Myntra-style MUI Navbar (AppBar) */}
      <MyntraAppBar position="static">
        <Toolbar>
          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold", color: "#ec407a" }} // Myntra Pink
          >
            Cerevyn Admin
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Geo-Fencing Dashboard
          </Typography>
        </Toolbar>
      </MyntraAppBar>

      {/* Page Container with custom pink background */}
      <MyntraBackground>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Map Card */}
            <Grid item xs={12} md={5}>
              <MyntraCard>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Live Map
                  </Typography>
                  <Paper
                    elevation={0}
                    sx={{
                      height: 300,
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: "1px solid #e0e0e0",
                    }}
                  >
                    <MapContainer
                      center={center}
                      zoom={15}
                      style={{ height: "100%", width: "100%" }}
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Circle
                        center={center}
                        radius={radius}
                        pathOptions={{
                          color: "#ec407a", // Darker Myntra Pink
                          fillColor: "#f48fb1", // Lighter Myntra Pink
                          fillOpacity: 0.4,
                        }}
                      />
                    </MapContainer>
                  </Paper>
                </CardContent>
              </MyntraCard>
            </Grid>

            {/* Logs Card */}
            <Grid item xs={12} md={7}>
              <MyntraCard>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Recent Logs
                  </Typography>

                  {/* Log List Container */}
                  <Box
                    sx={{
                      maxHeight: 350,
                      overflowY: "auto",
                      paddingRight: 1,
                    }}
                  >
                    <List disablePadding>
                      {logs.length === 0 ? (
                        <Box
                          sx={{
                            textAlign: "center",
                            mt: 5,
                            color: "text.secondary",
                          }}
                        >
                          <Typography>No logs found…</Typography>
                        </Box>
                      ) : (
                        logs.map((log, idx) => (
                          <ListItem
                            key={idx}
                            sx={{
                              my: 1,
                              borderRadius: "8px",
                              backgroundColor: "#fff0f2", // Very light pink for log item
                              border: "1px solid #f8bbd0", // Light pink border
                              "&:hover": {
                                backgroundColor: "#fce4ec", // Hover effect
                              },
                            }}
                          >
                            <ListItemText
                              primary={
                                <Typography
                                  component="span"
                                  sx={{
                                    fontWeight: "medium",
                                    color: "#a31545", // Deep pink for emphasis
                                  }}
                                >
                                  {log.user}
                                </Typography>
                              }
                              secondary={
                                <>
                                  <Typography
                                    component="span"
                                    variant="caption"
                                    color="text.secondary"
                                    display="block"
                                  >
                                    {log.latitude}, {log.longitude}
                                  </Typography>
                                  <Typography
                                    component="span"
                                    variant="caption"
                                    color="text.hint"
                                    display="block"
                                    mt={0.5}
                                  >
                                    {log.timestamp}
                                  </Typography>
                                </>
                              }
                            />
                          </ListItem>
                        ))
                      )}
                    </List>
                  </Box>
                </CardContent>
              </MyntraCard>
            </Grid>
          </Grid>
        </Container>
      </MyntraBackground>
    </>
  );
}