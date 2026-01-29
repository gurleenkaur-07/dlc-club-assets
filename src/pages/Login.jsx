import { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, LoginOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

/**
 * Login Page Component
 * This is a UI-only login page for the DLC Brand Asset Hub.
 * In a real application, this would connect to a backend authentication service.
 */
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  // Toggle password visibility
  const handleClickShowPassword = () => setShowPassword(!showPassword);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission (UI only - no actual authentication)
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would validate credentials against a backend
    alert('Login functionality is UI-only for this demo. Welcome, Designer!');
    navigate('/'); // Redirect to home page
  };

  return (
    <Box 
      className="d-flex justify-content-center align-items-center" 
      sx={{ minHeight: '80vh', bgcolor: '#f5f5f5', py: 5 }}
    >
      <Paper 
        elevation={6} 
        sx={{ 
          p: 5, 
          maxWidth: 450, 
          width: '100%', 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        }}
      >
        {/* Header Section */}
        <Box className="text-center mb-4">
          <LoginOutlined sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Designer Login
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Techtatva Deep Learning Club
          </Typography>
        </Box>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            name="email"
            label="Email Address"
            variant="outlined"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
            sx={{
              bgcolor: 'white',
              borderRadius: 1,
              '& .MuiOutlinedInput-root': { borderRadius: 1 }
            }}
          />

          <TextField
            fullWidth
            name="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            variant="outlined"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
            sx={{
              bgcolor: 'white',
              borderRadius: 1,
              '& .MuiOutlinedInput-root': { borderRadius: 1 }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleClickShowPassword} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{
              mt: 3,
              py: 1.5,
              fontSize: '1.1rem',
              bgcolor: 'white',
              color: '#667eea',
              fontWeight: 'bold',
              '&:hover': {
                bgcolor: '#f0f0f0',
              },
            }}
          >
            Login
          </Button>
        </form>

        {/* Footer Text */}
        <Typography variant="body2" align="center" sx={{ mt: 3, opacity: 0.8 }}>
          For official DLC designers only
        </Typography>
      </Paper>
    </Box>
  );
}
