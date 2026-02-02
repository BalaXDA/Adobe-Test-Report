// API configuration for frontend
// Uses environment variable for API base URL to support both local development and production

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

export default API_BASE_URL;
