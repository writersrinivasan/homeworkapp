const request = require('supertest');
const express = require('express');
const quizRoutes = require('../src/api/routes/quiz');
const cors = require('cors');

// Mock app for testing
const app = express();
app.use(cors());
app.use(express.json());

// Middleware to mock authentication for protected routes
app.use((req, res, next) => {
  req.user = { id: 'mockuser123', name: 'Mock User' };
  next();
});

app.use('/api/v1/quiz', quizRoutes);

describe('Quiz API', () => {
  describe('GET /api/v1/quiz', () => {
    it('should get all quizzes', async () => {
      const res = await request(app).get('/api/v1/quiz');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('success', true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe('POST /api/v1/quiz/submit', () => {
    it('should submit quiz answers', async () => {
      const quizSubmission = {
        topicId: 'somemocktopicid',
        answers: [
          {
            questionId: 'question1',
            selectedOption: 'option1'
          },
          {
            questionId: 'question2',
            selectedOption: 'option2'
          }
        ]
      };

      const res = await request(app)
        .post('/api/v1/quiz/submit')
        .send(quizSubmission);

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body.data).toHaveProperty('score');
    });
  });
});
