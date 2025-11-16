import React, { useState } from "react";
import {
  Container,
  Card,
  TextField,
  Button,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Divider,
  InputAdornment,
  IconButton,
  Paper,
  useTheme,
  useMediaQuery
} from "@mui/material";
import {
  Email,
  Visibility,
  VisibilityOff,
  Favorite,
  ShoppingBag,
  Person,
  Security
} from "@mui/icons-material";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@cerevyn.com") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/user";
    }
  };

  const handleDemoLogin = (role) => {
    if (role === 'admin') {
      setEmail("admin@cerevyn.com");
    } else {
      setEmail("user@example.com");
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #ff3f6c 0%, #ff6b3f 100%)',
      pt: 8
    }}>
      {/* Header */}
      <AppBar 
        position="fixed"
        elevation={0}
        sx={{ 
          bgcolor: 'transparent',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold',
              color: 'white',
              fontSize: '1.5rem'
            }}
          >
            Smart Attendance
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
           
            <IconButton sx={{ color: 'white' }}>
              <Person />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { md: '1fr 1fr' }, 
          gap: 6, 
          alignItems: 'center',
          minHeight: '80vh'
        }}>
          {/* Left Side - Branding */}
          <Box sx={{ 
            color: 'white',
            textAlign: { xs: 'center', md: 'left' }
          }}>
            <Typography 
              variant="h2" 
              sx={{ 
                fontWeight: 'bold',
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 2
              }}
            >
              Smart Attendance
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                opacity: 0.9,
                mb: 4,
                fontSize: { xs: '1.2rem', md: '1.5rem' }
              }}
            >
              Track your presence with precision and style
            </Typography>
            
            {/* Features */}
            <Box sx={{ display: 'grid', gap: 2, maxWidth: 400 }}>
              {[
                "Real-time location tracking",
                "Geofence-based attendance",
                "Beautiful analytics dashboard",
                "Secure and reliable"
              ].map((feature, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Security sx={{ fontSize: 20, opacity: 0.8 }} />
                  <Typography variant="body1">{feature}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Side - Login Card */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Card sx={{ 
              p: 4, 
              borderRadius: 3, 
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              maxWidth: 400,
              width: '100%',
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(10px)'
            }}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography 
                  variant="h4" 
                  fontWeight={700} 
                  sx={{ 
                    color: "#282c3f",
                    background: 'linear-gradient(135deg, #ff3f6c 0%, #ff6b3f 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    mb: 1
                  }}
                >
                  Welcome Back
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                  Sign in to continue your journey
                </Typography>
              </Box>

              <form onSubmit={handleLogin}>
                <TextField
                  label="Email Address"
                  fullWidth
                  variant="outlined"
                  sx={{ mb: 3 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: '#ff3f6c' }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Enter your email"
                />

                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  variant="outlined"
                  sx={{ mb: 4 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Security sx={{ color: '#ff3f6c' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Enter your password"
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #ff3f6c 0%, #ff6b3f 100%)',
                    "&:hover": {
                      background: 'linear-gradient(135deg, #e73760 0%, #e65a3f 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 10px 20px rgba(255, 63, 108, 0.3)'
                    },
                    py: 1.5,
                    fontSize: "16px",
                    borderRadius: "12px",
                    fontWeight: 'bold',
                    textTransform: 'none',
                    transition: 'all 0.3s ease',
                    mb: 2
                  }}
                  size="large"
                >
                  Continue
                </Button>
              </form>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', px: 2 }}>
                  or try demo
                </Typography>
              </Divider>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleDemoLogin('user')}
                  sx={{
                    borderColor: '#ff3f6c',
                    color: '#ff3f6c',
                    "&:hover": {
                      borderColor: '#e73760',
                      backgroundColor: 'rgba(255, 63, 108, 0.04)',
                      transform: 'translateY(-1px)'
                    },
                    borderRadius: "10px",
                    textTransform: 'none',
                    fontWeight: 'bold',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Demo User
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleDemoLogin('admin')}
                  sx={{
                    borderColor: '#ff3f6c',
                    color: '#ff3f6c',
                    "&:hover": {
                      borderColor: '#e73760',
                      backgroundColor: 'rgba(255, 63, 108, 0.04)',
                      transform: 'translateY(-1px)'
                    },
                    borderRadius: "10px",
                    textTransform: 'none',
                    fontWeight: 'bold',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Demo Admin
                </Button>
              </Box>

              <Typography 
                variant="body2" 
                sx={{ 
                  textAlign: 'center', 
                  mt: 3, 
                  color: 'text.secondary',
                  fontSize: '0.75rem'
                }}
              >
                By continuing, you agree to our Terms of Service
              </Typography>
            </Card>
          </Box>
        </Box>
      </Container>

      {/* Footer */}
      <Box sx={{ 
        bgcolor: 'rgba(0,0,0,0.1)', 
        color: 'white', 
        textAlign: 'center', 
        py: 3,
        mt: 8
      }}>
        <Typography variant="body2">
          © 2024 Attendance System. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}