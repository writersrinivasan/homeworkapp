const express = require('express');
const cors = require('cors');

const app = express();

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));

// Body parser
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Test API is running...');
});

app.post('/api/v1/auth/register', (req, res) => {
  console.log('Registration request received:', req.body);
  
  // Validate input
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Please provide name, email and password'
    });
  }
  
  // Mock successful registration
  res.status(201).json({ 
    success: true, 
    token: 'mock_jwt_token_for_testing',
    user: {
      id: '123',
      name: req.body.name,
      email: req.body.email
    }
  });
});

app.post('/api/v1/auth/login', (req, res) => {
  console.log('Login request received:', req.body);
  
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Please provide email and password'
    });
  }
  
  // For testing, accept any credentials
  res.status(200).json({
    success: true,
    token: 'mock_jwt_token_for_testing',
    user: {
      id: '123',
      name: 'Test User',
      email: email
    }
  });
});

const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to test the API`);
});
