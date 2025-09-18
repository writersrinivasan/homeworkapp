const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz');
const { protect } = require('../middleware/auth');

// @route   GET api/quiz/topics
// @desc    Get all topics
// @access  Public
router.get('/topics', quizController.getTopics);

// @route   GET api/quiz/questions/:topicId
// @desc    Get questions for a topic
// @access  Private
router.get('/questions/:topicId', protect, quizController.getQuestions);

// @route   POST api/quiz/submit
// @desc    Submit quiz answers
// @access  Private
router.post('/submit', protect, quizController.submitQuiz);

// @route   GET api/quiz/results
// @desc    Get quiz results for a user
// @access  Private
router.get('/results', protect, quizController.getQuizResults);

module.exports = router;
