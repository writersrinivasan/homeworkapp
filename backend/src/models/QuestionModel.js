const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  topic: {
    type: mongoose.Schema.ObjectId,
    ref: 'Topic',
    required: true,
  },
  questionText: {
    type: String,
    required: true,
  },
  options: [
    {
      text: {
        type: String,
        required: true,
      },
      isCorrect: {
        type: Boolean,
        required: true,
        default: false,
      },
    },
  ],
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium',
  },
});

module.exports = mongoose.model('Question', QuestionSchema);
