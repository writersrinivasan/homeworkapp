import API from './api';

export const getTopics = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await API.get('/quiz/topics', config);
  return response.data;
};

export const getQuestions = async (topicId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await API.get(`/quiz/questions/${topicId}`, config);
  return response.data;
};

export const submitQuiz = async (quizData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await API.post('/quiz/submit', quizData, config);
  return response.data;
};

export const getResults = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await API.get('/quiz/results', config);
  return response.data;
};
