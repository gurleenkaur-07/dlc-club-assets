import { useAppContext } from '../context/AppContext';
import { Paper, Typography, Box, Chip, Fab, IconButton, Tooltip, Tabs, Tab } from '@mui/material';
import { Table } from 'react-bootstrap';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import QueueIcon from '@mui/icons-material/Queue';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

/**
 * Dashboard Component - Displays "Enrolled Assets"
 * Shows both design requests and queued downloads.
 * This acts as the "View Enrolled Courses" equivalent for the case study.
 */
export default function Dashboard() {
  // Access requested designs and download queue from global context
  const { requestedDesigns, downloadQueue, removeFromQueue } = useAppContext();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);

  const handleAddRequest = () => {
    navigate('/request');
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  return (
    <div className="container my-5">
      {/* Header Section */}
      <Box className="text-center mb-5">
        <AssignmentIcon sx={{ fontSize: 60, color: '#667eea', mb: 2 }} />
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
          My Design Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage your download queue and track submitted design requests.
        </Typography>
      </Box>

      {/* Tabs for switching between Download Queue and Design Requests */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          centered
          sx={{
            '& .MuiTab-root': { fontWeight: 'bold', fontSize: '1rem' },
            '& .Mui-selected': { color: '#667eea' }
          }}
        >
          <Tab 
            icon={<QueueIcon />} 
            label={`Download Queue (${downloadQueue.length})`} 
            iconPosition="start"
          />
          <Tab 
            icon={<AssignmentIcon />} 
            label={`Design Requests (${requestedDesigns.length})`}
            iconPosition="start"
          />
        </Tabs>
      </Box>

      {/* Tab Panel 0: Download Queue */}
      {tabValue === 0 && (
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
            Assets Ready for Download
          </Typography>
          {downloadQueue.length === 0 ? (
            <Box className="text-center py-5">
              <QueueIcon sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
              <Typography variant="h5" color="textSecondary" gutterBottom>
                No Assets in Queue
              </Typography>
              <Typography variant="body1" color="textSecondary">
                Browse the gallery and add assets to your download queue!
              </Typography>
            </Box>
          ) : (
            <Table striped bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Asset Name</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {downloadQueue.map((asset, index) => (
                  <tr key={asset.id}>
                    <td>{index + 1}</td>
                    <td>{asset.title}</td>
                    <td>
                      <Chip 
                        label={asset.category} 
                        size="small" 
                        color="primary" 
                        variant="outlined" 
                      />
                    </td>
                    <td>
                      <Tooltip title="Download Asset" arrow>
                        <IconButton color="primary" size="small" sx={{ mr: 1 }}>
                          <DownloadIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Remove from Queue" arrow>
                        <IconButton 
                          color="error" 
                          size="small"
                          onClick={() => removeFromQueue(asset.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Paper>
      )}

      {/* Tab Panel 1: Design Requests */}
      {tabValue === 1 && (
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
            My Design Requests
          </Typography>
          {requestedDesigns.length === 0 ? (
            <Box className="text-center py-5">
              <PendingActionsIcon sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
              <Typography variant="h5" color="textSecondary" gutterBottom>
                No Design Requests Yet
              </Typography>
              <Typography variant="body1" color="textSecondary">
                Submit a design request to see it appear here!
              </Typography>
            </Box>
          ) : (
            <Table striped bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Date Requested</th>
                </tr>
              </thead>
              <tbody>
                {requestedDesigns.map((request, index) => (
                  <tr key={request.id}>
                    <td>{index + 1}</td>
                    <td>{request.fullName}</td>
                    <td>{request.email}</td>
                    <td>
                      <Chip 
                        label={request.category} 
                        size="small" 
                        color="primary" 
                        variant="outlined" 
                      />
                    </td>
                    <td>{request.description}</td>
                    <td>
                      <Chip 
                        label={request.status} 
                        size="small" 
                        color={request.status === 'Pending' ? 'warning' : 'success'}
                      />
                    </td>
                    <td>{request.dateRequested}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Paper>
      )}

      {/* Summary Stats */}
      <Box className="mt-4 text-center">
        <Typography variant="body1" color="textSecondary">
          Total Items in Queue: <strong>{downloadQueue.length}</strong> | 
          Total Requests: <strong>{requestedDesigns.length}</strong>
        </Typography>
      </Box>

      {/* Floating Action Button to Add New Request */}
      <Tooltip title="Add New Design Request" arrow>
        <Fab 
          color="primary" 
          aria-label="add"
          onClick={handleAddRequest}
          sx={{ 
            position: 'fixed', 
            bottom: 32, 
            right: 32,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
            }
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>
    </div>
  );
}
