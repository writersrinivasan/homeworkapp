import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { getTopics } from '../services/quiz';
import { AuthContext } from '../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const [topics, setTopics] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const response = await getTopics(token);
        setTopics(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (token) {
      fetchTopics();
    }
  }, [token]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Quiz', { topicId: item._id })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcomeMessage}>Good evening, Student!</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Daily Goal & Streak</Text>
        {/* Placeholder for streak visualization */}
        <Text style={styles.cardContent}>Your current streak: 5 days</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Continue Learning</Text>
        {/* Placeholder for last topic */}
        <Text style={styles.cardContent}>Topic: Integrals</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Access</Text>
        <View style={styles.quickAccessContainer}>
            <View style={styles.quickAccessItem}>
                <Text>Today's Challenge</Text>
            </View>
            <View style={styles.quickAccessItem}>
                <Text>Start a New Quiz</Text>
            </View>
            <View style={styles.quickAccessItem}>
                <Text>Revision Zone</Text>
            </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Progress Snapshot</Text>
        {/* Placeholder for graph */}
        <Text style={styles.cardContent}>[Mini-graph showing overall progress]</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Leaderboard</Text>
        {/* Placeholder for leaderboard */}
        <Text style={styles.cardContent}>Your Rank: #10</Text>
        <Text style={styles.cardContent}>1. Student A</Text>
        <Text style={styles.cardContent}>2. Student B</Text>
        <Text style={styles.cardContent}>3. Student C</Text>
      </View>

      <Text style={styles.header}>Welcome!</Text>
      <Text style={styles.subHeader}>Choose a topic to start a quiz:</Text>
      <FlatList
        data={topics}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1931',
    padding: 20,
  },
  welcomeMessage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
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
  quickAccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    backgroundColor: '#4FBDBA',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subHeader: {
    fontSize: 18,
    marginBottom: 16,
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

export default HomeScreen;
