import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { getQuestions, submitQuiz } from '../services/quiz';
import { AuthContext } from '../context/AuthContext';

const QuizScreen = ({ route, navigation }) => {
  const { topicId } = route.params;
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await getQuestions(topicId, token);
        setQuestions(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (token) {
      fetchQuestions();
    }
  }, [topicId, token]);

  const handleSelectOption = (questionId, optionId) => {
    const newAnswers = [...answers.filter(a => a.questionId !== questionId), { questionId, optionId }];
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      await submitQuiz({ topicId, answers }, token);
      navigation.navigate('Progress');
    } catch (error) {
      console.error(error);
    }
  };

  const renderQuestion = ({ item }) => (
    <View style={styles.questionContainer}>
      <Text style={styles.questionText}>{item.questionText}</Text>
      {item.options.map(option => (
        <TouchableOpacity
          key={option._id}
          style={[
            styles.option,
            answers.find(a => a.optionId === option._id) && styles.selectedOption,
          ]}
          onPress={() => handleSelectOption(item._id, option._id)}
        >
          <Text>{option.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={questions}
        renderItem={renderQuestion}
        keyExtractor={(item) => item._id}
      />
      <Button title="Submit Quiz" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1931',
    padding: 20,
  },
  questionContainer: {
    marginBottom: 16,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: 'white',
  },
  option: {
    backgroundColor: '#162946',
    padding: 12,
    marginVertical: 4,
    borderRadius: 4,
  },
  selectedOption: {
    backgroundColor: '#4FBDBA',
  },
});

export default QuizScreen;
