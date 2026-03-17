const express = require('express');
const path    = require('path');
const app     = express();
const PORT    = process.env.PORT || 3000;

// Serve static files — images, css, etc.
app.use(express.static(__dirname));

// Main docs page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'jupylite-docs.html'));
});

// Health check for Railway
app.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'JupyLite Website' });
});

app.listen(PORT, () => {
  console.log(`JupyLite docs running on http://localhost:${PORT}`);
});
