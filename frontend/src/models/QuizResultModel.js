class QuizResult {
  constructor(id, user, topic, score, totalQuestions, completedAt) {
    this.id = id;
    this.user = user;
    this.topic = topic;
    this.score = score;
    this.totalQuestions = totalQuestions;
    this.completedAt = completedAt;
  }
}

export default QuizResult;
