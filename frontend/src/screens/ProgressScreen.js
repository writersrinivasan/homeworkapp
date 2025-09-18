import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { getResults } from '../services/quiz';
import { AuthContext } from '../context/AuthContext';

const ProgressScreen = () => {
  const [results, setResults] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await getResults(token);
        setResults(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (token) {
      fetchResults();
    }
  }, [token]);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.topic.name}</Text>
      <Text>Score: {item.score} / {item.totalQuestions}</Text>
      <Text>Completed: {new Date(item.completedAt).toLocaleDateString()}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Your Progress</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Overall Progress</Text>
        {/* Placeholder for overall progress visualization */}
        <Text style={styles.cardContent}>60% of syllabus completed</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Topic-wise Mastery</Text>
        {/* Placeholder for topic mastery list */}
        <Text style={styles.topicMasteryItem}>Integrals: 85%</Text>
        <Text style={styles.topicMasteryItem}>Matrices: 70%</Text>
        <Text style={styles.topicMasteryItem}>Probability: 50%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quiz History</Text>
        {/* Placeholder for quiz history list */}
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Performance Analytics</Text>
        {/* Placeholder for graphs */}
        <Text style={styles.cardContent}>[Graph showing score trends over time]</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1931',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#162946',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  cardContent: {
    fontSize: 16,
    color: 'white',
  },
  topicMasteryItem: {
    fontSize: 16,
    color: 'white',
    marginBottom: 5,
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProgressScreen;
