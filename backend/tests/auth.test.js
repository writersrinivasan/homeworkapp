const request = require('supertest');
const express = require('express');
const authRoutes = require('../src/api/routes/auth');
const cors = require('cors');

// Mock app for testing
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/v1/auth', authRoutes);

describe('Authentication API', () => {
  // Registration tests
  describe('POST /api/v1/auth/register', () => {
    it('should register a new user with valid data', async () => {
      // This test assumes MongoDB is running and connected
      // For quick testing, we're using a unique email each time
      const testUser = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(testUser);

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('token');
    });

    it('should not register a user without required fields', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ name: 'Test User' }); // Missing email and password

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('success', false);
    });
  });

  // Login tests
  describe('POST /api/v1/auth/login', () => {
    it('should login with correct credentials', async () => {
      // First register a user
      const testUser = {
        name: 'Login Test User',
        email: `login${Date.now()}@example.com`,
        password: 'password123'
      };

      await request(app)
        .post('/api/v1/auth/register')
        .send(testUser);

      // Then try to login
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('token');
    });

    it('should not login with incorrect password', async () => {
      // First register a user
      const testUser = {
        name: 'Failed Login Test User',
        email: `failedlogin${Date.now()}@example.com`,
        password: 'password123'
      };

      await request(app)
        .post('/api/v1/auth/register')
        .send(testUser);

      // Then try to login with wrong password
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: testUser.email,
          password: 'wrongpassword'
        });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('success', false);
    });
  });
});
