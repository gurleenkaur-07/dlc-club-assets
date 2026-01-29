import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext'; // Import Context Provider
import BrandNavbar from './components/BrandNavbar';
import AssetGallery from './pages/AssetGallery';
import DesignRequest from './pages/DesignRequest';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

/**
 * Main App Component
 * Wraps the entire application with AppProvider for global state management.
 * Implements SPA routing using react-router-dom.
 */
function App() {
  return (
    <AppProvider>
      <Router>
        <BrandNavbar /> 
        <Routes>
          {/* Home Page - Asset Gallery with Feedback */}
          <Route path="/" element={<AssetGallery />} />
          
          {/* Design Request Form Page */}
          <Route path="/request" element={<DesignRequest />} />
          
          {/* Login Page (UI Only) */}
          <Route path="/login" element={<Login />} />
          
          {/* Dashboard - View Enrolled Assets (Requested Designs) */}
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;