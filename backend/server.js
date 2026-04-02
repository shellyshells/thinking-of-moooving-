const express = require('express');
const path = require('path');

const apiRoutes = require('./routes/api');

const app = express();
const port = 3000;

app.use(express.json());

// API routes
app.use('/api', apiRoutes);

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Add a route for the root path
app.get('/', (req, res) => {
  console.log('Request to / received');
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
