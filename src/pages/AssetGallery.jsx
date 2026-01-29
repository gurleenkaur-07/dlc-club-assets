import { useState } from 'react';
import { ImageList, ImageListItem, ImageListItemBar, IconButton, Chip, Paper, Typography, TextField, Button, Rating, Box, Tabs, Tab, Snackbar, Alert, Tooltip } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import FeedbackIcon from '@mui/icons-material/Feedback';
import SendIcon from '@mui/icons-material/Send';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { useAppContext } from '../context/AppContext';

const itemData = [
  { img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe', title: 'Techtatva Logo', category: 'Logos' },
  { img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d', title: 'AI Workshop Poster', category: 'Posters' },
  { img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee', title: 'React Banner', category: 'Posters' },
  { img: 'https://images.unsplash.com/photo-1557683316-973673baf926', title: 'DLC Color Palette', category: 'Guidelines' },
  { img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113', title: 'Brand Logo Alt', category: 'Logos' },
  { img: 'https://images.unsplash.com/photo-1634942537034-2531766767d1', title: 'Typography Guide', category: 'Guidelines' },
];

export default function AssetGallery() {
  // Access context for feedback submission and download queue
  const { addFeedback, addToQueue } = useAppContext();
  
  // Local state for feedback form
  const [rating, setRating] = useState(0); // Start with no rating
  const [feedbackText, setFeedbackText] = useState('');
  
  // State for category filtering
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // State for Snackbar notification
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  // Filter assets based on selected category
  const filteredAssets = selectedCategory === 'All' 
    ? itemData 
    : itemData.filter((item) => item.category === selectedCategory);

  // Handle category change
  const handleCategoryChange = (event, newValue) => {
    setSelectedCategory(newValue);
  };

  // Handle adding asset to download queue
  const handleAddToQueue = (asset) => {
    addToQueue(asset);
    setSnackbarMessage(`"${asset.title}" added to download queue!`);
    setSnackbarSeverity('success');
    setSnackbarOpen(true);
  };

  // Handle feedback submission with validation
  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (rating > 0 && feedbackText.trim()) {
      addFeedback({
        rating,
        comment: feedbackText,
      });
      // Reset form
      setRating(0);
      setFeedbackText('');
      setSnackbarMessage('Feedback submitted successfully!');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
    }
  };

  // Check if submit button should be disabled
  const isSubmitDisabled = rating === 0 || feedbackText.trim() === '';

  // Close snackbar
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <div className="container my-5">
      {/* Header Section */}
      <div className="text-center mb-4">
        <h1 className="display-5 fw-bold">Brand Asset Hub</h1>
        <p className="text-muted">Official Techtatva Deep Learning Club visual resources.</p>
      </div>

      {/* Category Filter Tabs */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Tabs 
          value={selectedCategory} 
          onChange={handleCategoryChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ 
            bgcolor: 'white', 
            borderRadius: 2, 
            boxShadow: 2,
            '& .MuiTab-root': { fontWeight: 'bold' },
            '& .Mui-selected': { color: '#667eea' }
          }}
        >
          <Tab label="All Assets" value="All" />
          <Tab label="Logos" value="Logos" />
          <Tab label="Posters" value="Posters" />
          <Tab label="Guidelines" value="Guidelines" />
        </Tabs>
      </Box>

      {/* Asset Gallery Section - Centered */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
        <ImageList cols={2} gap={20} sx={{ maxWidth: 1200 }} rowHeight={400}>
          {filteredAssets.map((item) => (
            <ImageListItem key={item.img} className="rounded overflow-hidden border">
              <img src={item.img} alt={item.title} loading="lazy" style={{ height: '400px', objectFit: 'cover' }} />
              <ImageListItemBar
                title={item.title}
                subtitle={<Chip label={item.category} size="small" sx={{ color: 'white', borderColor: 'white' }} variant="outlined" />}
                actionIcon={
                  <Tooltip title="Add to Download Queue" arrow>
                    <IconButton 
                      sx={{ color: 'white' }} 
                      aria-label={`add ${item.title} to queue`}
                      onClick={() => handleAddToQueue(item)}
                    >
                      <AddShoppingCartIcon />
                    </IconButton>
                  </Tooltip>
                }
              />
            </ImageListItem>
          ))}
        </ImageList>
      </Box>

      {/* Feedback Section */}
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, bgcolor: '#f9f9f9', maxWidth: 800, width: '100%' }}>
        <Box className="text-center mb-3">
          <FeedbackIcon sx={{ fontSize: 50, color: '#667eea', mb: 1 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Provide Feedback
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Help us improve the DLC Brand Asset Hub with your valuable feedback!
          </Typography>
        </Box>

        <form onSubmit={handleFeedbackSubmit}>
          {/* Rating Component */}
          <Box className="text-center mb-3">
            <Typography component="legend" sx={{ mb: 1 }}>
              Rate your experience:
            </Typography>
            <Rating
              name="user-rating"
              value={rating}
              onChange={(event, newValue) => setRating(newValue)}
              size="large"
              sx={{ fontSize: '3rem' }}
            />
          </Box>

          {/* Feedback Text */}
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Your Feedback"
            placeholder="Tell us what you think about our assets, design quality, or any suggestions..."
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            margin="normal"
            required
          />

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            endIcon={<SendIcon />}
            disabled={isSubmitDisabled}
            sx={{
              mt: 2,
              py: 1.5,
              fontSize: '1.1rem',
              bgcolor: '#667eea',
              '&:hover': { bgcolor: '#5568d3' },
              '&:disabled': { bgcolor: '#ccc', color: '#666' }
            }}
          >
            Submit Feedback
          </Button>
        </form>
      </Paper>
      </Box>

      {/* Snackbar for Notifications */}
      <Snackbar 
        open={snackbarOpen} 
        autoHideDuration={4000} 
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}