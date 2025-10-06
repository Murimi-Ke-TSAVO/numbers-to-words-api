// Import the express library
const express = require('express');
// Import our number converter
const NumberToWordsConverter = require('./numberConverter');

// Create our app
const app = express();
// Use port 3000, or whatever the environment tells us to use
const PORT = process.env.PORT || 3000;

// This lets our API understand JSON data
app.use(express.json());

// Create our main API endpoint
app.post('/convert', (req, res) => {
  try {
    console.log("Received request:", req.body);
    
    // Get the numbers from the request body
    const { numbers } = req.body;
    
    // Check if we got valid input
    if (!numbers || !Array.isArray(numbers)) {
      return res.status(400).json({
        error: "Please provide an object with a 'numbers' array like: { numbers: [1, 2, 3] }"
      });
    }
    
    // Convert each number to words
    const results = numbers.map(num => {
      // Check if it's a valid number
      if (typeof num !== 'number' || !Number.isInteger(num)) {
        throw new Error(`'${num}' is not a valid integer`);
      }
      // Use our converter
      return NumberToWordsConverter.convert(num);
    });
    
    // Send back the results
    res.json({ results });
    
  } catch (error) {
    // If something went wrong, send an error message
    res.status(400).json({ error: error.message });
  }
});

// A simple test route to check if our API is working
app.get('/test', (req, res) => {
  res.json({ message: "API is working!" });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Number to Words API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
});

// Export the app for testing
module.exports = app;