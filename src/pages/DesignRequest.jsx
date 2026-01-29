import { useState } from 'react';
import { TextField, MenuItem, Button, Paper, Typography, Box } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function DesignRequest() {
  // Access context to save design requests
  const { addDesignRequest } = useAppContext();
  const navigate = useNavigate();

  // Local state for form fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    category: 'Social Media',
    description: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add request to global context
    addDesignRequest(formData);
    // Show success message
    alert('Design request submitted successfully! Check your Dashboard to view it.');
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      category: 'Social Media',
      description: '',
    });
    // Navigate to dashboard
    navigate('/dashboard');
  };

  return (
    <Box className="container my-5 d-flex justify-content-center">
      <Paper elevation={4} sx={{ p: 4, maxWidth: 600, width: '100%', borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          Design Request Form
        </Typography>
        <Typography variant="body1" color="textSecondary" align="center" className="mb-4">
          Need a graphic for your next DLC event? Submit the details below.
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField 
            fullWidth 
            name="fullName"
            label="Full Name" 
            variant="outlined" 
            margin="normal" 
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          
          <TextField 
            fullWidth 
            name="email"
            label="Email Address" 
            type="email"
            variant="outlined" 
            margin="normal" 
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <TextField 
            select 
            fullWidth 
            name="category"
            label="Design Category" 
            margin="normal" 
            value={formData.category}
            onChange={handleChange}
          >
            <MenuItem value="Branding">Logo/Branding</MenuItem>
            <MenuItem value="Social Media">Social Media Post</MenuItem>
            <MenuItem value="Print">Poster/Print</MenuItem>
          </TextField>

          <TextField 
            fullWidth 
            name="description"
            multiline 
            rows={4} 
            label="Project Description" 
            placeholder="Describe your vision, colors, and deadline..." 
            margin="normal" 
            value={formData.description}
            onChange={handleChange}
            required
          />

          <Button 
            type="submit"
            fullWidth 
            variant="contained" 
            size="large" 
            endIcon={<SendIcon />}
            sx={{ mt: 3, py: 1.5, fontSize: '1.1rem' }}
          >
            Submit Request
          </Button>
        </form>
      </Paper>
    </Box>
  );
}