// Import Express.js
const express = require('express');

// Create an Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Environment variables
const port = process.env.PORT || 3000;
const verifyToken = process.env.VERIFY_TOKEN;

// GET webhook (verification)
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === verifyToken) {
    console.log("WEBHOOK VERIFIED");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// POST webhook (events)
app.post('/webhook', (req, res) => {
  console.log("Webhook event received:");
  console.log(JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
