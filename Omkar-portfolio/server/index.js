// Load environment variables from .env file
require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// --- Middleware ---
// CORS configuration
if (NODE_ENV === 'development') {
  app.use(cors()); // Allow all origins in development
} else {
  // In production, restrict CORS to specific origins if needed
  // Example: app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'https://your-frontend-domain.com' }));
  // For now, keeping it open or more restrictive based on actual deployment needs
  app.use(cors()); // Or a more restrictive policy based on your deployment strategy
}
app.use(express.json());

// --- API Routes ---
// Import and use API routes from a separate file
const apiRoutes = require('./api');
app.use('/api', apiRoutes); // All routes in api.js will be prefixed with /api

// --- Serve Client Production Build ---
// In production, serve the client's static files
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (NODE_ENV === 'production') {
  app.use(express.static(clientDist));

  // Catch-all route to serve index.html for SPA routing
  app.get('*', (req, res) => {
    const indexHtml = path.join(clientDist, 'index.html');
    res.sendFile(indexHtml, err => {
      if (err) {
        console.error('Error serving index.html:', err);
        res.status(404).send('Not Found');
      }
    });
  });
} else {
  // In development, you might want to proxy requests to the client's dev server
  // or simply not serve anything from 'dist'
  console.log('Server running in development mode. Client build is not served by Express.');
}

// --- Error Handling Middleware ---
app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging
  res.status(500).send('Something broke!'); // Send a generic error response
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT} in ${NODE_ENV} mode`);
  if (NODE_ENV === 'production') {
    console.log(`Serving client build from ${clientDist}`);
  }
});
