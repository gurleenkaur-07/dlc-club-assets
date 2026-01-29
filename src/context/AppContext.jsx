import { createContext, useState, useContext } from 'react';

// Create Context for managing app-wide state
const AppContext = createContext();

// Custom hook to use the AppContext
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

// Provider component to wrap the app and provide state
export const AppProvider = ({ children }) => {
  // State to track requested designs (acts as "enrolled assets")
  const [requestedDesigns, setRequestedDesigns] = useState([]);
  
  // State to track feedback submissions
  const [feedbackList, setFeedbackList] = useState([]);
  
  // State to track download queue (acts as "cart" for assets)
  const [downloadQueue, setDownloadQueue] = useState([]);

  // Function to add a new design request
  const addDesignRequest = (request) => {
    const newRequest = {
      id: Date.now(), // Simple unique ID
      ...request,
      status: 'Pending',
      dateRequested: new Date().toLocaleDateString(),
    };
    setRequestedDesigns((prev) => [...prev, newRequest]);
  };

  // Function to add feedback
  const addFeedback = (feedback) => {
    const newFeedback = {
      id: Date.now(),
      ...feedback,
      date: new Date().toLocaleDateString(),
    };
    setFeedbackList((prev) => [...prev, newFeedback]);
  };

  // Function to add asset to download queue
  const addToQueue = (asset) => {
    // Check if asset is already in queue
    const isInQueue = downloadQueue.some((item) => item.title === asset.title);
    if (!isInQueue) {
      setDownloadQueue((prev) => [...prev, { ...asset, id: Date.now() }]);
    }
  };

  // Function to remove asset from download queue
  const removeFromQueue = (assetId) => {
    setDownloadQueue((prev) => prev.filter((item) => item.id !== assetId));
  };

  // Context value that will be available to all consuming components
  const value = {
    requestedDesigns,
    addDesignRequest,
    feedbackList,
    addFeedback,
    downloadQueue,
    addToQueue,
    removeFromQueue,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
