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

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
