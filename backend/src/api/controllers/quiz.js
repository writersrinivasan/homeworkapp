const Topic = require('../../models/TopicModel');
const Question = require('../../models/QuestionModel');
const QuizResult = require('../../models/QuizResultModel');
const asyncHandler = require('../middleware/async');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all topics
// @route   GET /api/quiz/topics
// @access  Public
exports.getTopics = asyncHandler(async (req, res, next) => {
  const topics = await Topic.find();

  res.status(200).json({
    success: true,
    data: topics,
  });
});

// @desc    Get questions for a topic
// @route   GET /api/quiz/questions/:topicId
// @access  Private
exports.getQuestions = asyncHandler(async (req, res, next) => {
  const questions = await Question.find({ topic: req.params.topicId });

  if (!questions) {
    return next(
      new ErrorResponse(`No questions found for topic id ${req.params.topicId}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: questions,
  });
});

// @desc    Submit quiz answers
// @route   POST /api/quiz/submit
// @access  Private
exports.submitQuiz = asyncHandler(async (req, res, next) => {
  const { topicId, answers } = req.body;
  const questions = await Question.find({ topic: topicId });

  let score = 0;
  questions.forEach(question => {
    const answer = answers.find(a => a.questionId === question._id.toString());
    if (answer) {
      const option = question.options.find(o => o._id.toString() === answer.optionId);
      if (option && option.isCorrect) {
        score++;
      }
    }
  });

  const quizResult = await QuizResult.create({
    user: req.user.id,
    topic: topicId,
    score,
    totalQuestions: questions.length,
  });

  res.status(201).json({
    success: true,
    data: quizResult,
  });
});

// @desc    Get quiz results for a user
// @route   GET /api/quiz/results
// @access  Private
exports.getQuizResults = asyncHandler(async (req, res, next) => {
  const results = await QuizResult.find({ user: req.user.id }).populate('topic', 'name');

  res.status(200).json({
    success: true,
    data: results,
  });
});
