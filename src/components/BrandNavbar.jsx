import { useState } from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Autocomplete, TextField, Tooltip } from '@mui/material';
import BrushIcon from '@mui/icons-material/Brush';
import { useAppContext } from '../context/AppContext';

// Sample asset data for search functionality
const assetNames = [
  'Techtatva Logo',
  'AI Workshop Poster',
  'React Banner',
  'DLC Color Palette',
  'Brand Logo Alt',
  'Typography Guide'
];

export default function BrandNavbar() {
  const { downloadQueue } = useAppContext();
  const [searchValue, setSearchValue] = useState(null);

  // Handle search selection
  const handleSearchChange = (event, newValue) => {
    setSearchValue(newValue);
    if (newValue) {
      // Navigate to gallery and filter (for now just navigate)
      window.location.href = '/';
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
      <Container>
        {/* Branding with an MUI Icon */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <BrushIcon sx={{ mr: 1, color: '#90caf9' }} />
          <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>DLC DESIGN HUB</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Search Bar */}
          <div className="mx-auto d-none d-lg-block" style={{ width: '300px' }}>
            <Autocomplete
              options={assetNames}
              value={searchValue}
              onChange={handleSearchChange}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  placeholder="Search assets..." 
                  size="small"
                  sx={{ 
                    bgcolor: 'white', 
                    borderRadius: 1,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: 'transparent' }
                    }
                  }}
                />
              )}
            />
          </div>

          <Nav className="ms-auto">
            <Tooltip title="Browse all brand assets" arrow>
              <Nav.Link as={Link} to="/">Asset Gallery</Nav.Link>
            </Tooltip>
            
            <Tooltip title="Submit a new design request" arrow>
              <Nav.Link as={Link} to="/request">Request Design</Nav.Link>
            </Tooltip>
            
            <Tooltip title="View your requests and downloads" arrow>
              <Nav.Link as={Link} to="/dashboard" className="position-relative">
                My Dashboard
                {downloadQueue.length > 0 && (
                  <Badge 
                    bg="danger" 
                    pill 
                    className="position-absolute top-0 start-100 translate-middle"
                  >
                    {downloadQueue.length}
                  </Badge>
                )}
              </Nav.Link>
            </Tooltip>
            
            <Tooltip title="Designer portal access" arrow>
              <Nav.Link as={Link} to="/login" className="btn btn-outline-info btn-sm ms-lg-3 text-white">
                Designer Login
              </Nav.Link>
            </Tooltip>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}