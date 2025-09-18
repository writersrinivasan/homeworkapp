const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// Load environment variables
dotenv.config({ path: './src/config/config.env' });

// Connect to database
console.log('Attempting to connect to database...');
try {
  connectDB().catch(error => {
    console.error('Database connection error:', error.message);
    console.log('Continuing without database connection for API testing...');
  });
} catch (error) {
  console.error('Database connection error:', error.message);
  console.log('Continuing without database connection for API testing...');
}

// Route files
const authRoutes = require('./api/routes/auth');
const quizRoutes = require('./api/routes/quiz');

const app = express();

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'], // Allow the web app to connect
  credentials: true
}));

// Body parser
app.use(express.json());

// Mount routers
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/quiz', quizRoutes);

const PORT = process.env.PORT || 5000;

const server = app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

app.get('/', (req, res) => {
  res.send('API is running...');
});
