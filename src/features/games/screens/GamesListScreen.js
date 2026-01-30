import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { isGameDownloaded, downloadGame, getGamePath } from '../services/GameService';

// Dummy HTML5 games (using simple web pages for demonstration)
const GAMES = [
  { id: 'game1', title: 'HTML5 Test Game 1', url: 'https://info.cern.ch/hypertext/WWW/TheProject.html' }, 
  { id: 'game2', title: 'HTML5 Test Game 2', url: 'https://www.w3.org/History/1992/xcill/hypertext/hypertext/WWW/TheProject.html' },
];

const GamesListScreen = ({ navigation }) => {
  const [localGames, setLocalGames] = useState({});
  const [downloading, setDownloading] = useState({});

  const checkStatuses = async () => {
    const statusMap = {};
    for (const game of GAMES) {
      const exists = await isGameDownloaded(game.id);
      statusMap[game.id] = exists;
    }
    setLocalGames(statusMap);
  };

  useFocusEffect(
    React.useCallback(() => {
      checkStatuses();
    }, [])
  );

  const handleDownload = async (game) => {
    setDownloading(prev => ({ ...prev, [game.id]: true }));
    try {
      await downloadGame(game.id, game.url);
      setLocalGames(prev => ({ ...prev, [game.id]: true }));
      Alert.alert('Success', `${game.title} downloaded!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to download game.');
    } finally {
      setDownloading(prev => ({ ...prev, [game.id]: false }));
    }
  };

  const handlePlay = (game) => {
    const path = getGamePath(game.id);
    navigation.navigate('GamePlayer', { game, localPath: path });
  };

  const renderItem = ({ item }) => {
    const isDownloaded = localGames[item.id];
    const isDownloading = downloading[item.id];

    return (
      <View style={styles.item}>
        <Text style={styles.itemText}>{item.title}</Text>
        
        {isDownloading ? (
          <ActivityIndicator color="#007AFF" />
        ) : isDownloaded ? (
          <TouchableOpacity 
            style={[styles.button, styles.playButton]} 
            onPress={() => handlePlay(item)}
          >
            <Text style={styles.buttonText}>Play Offline</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[styles.button, styles.downloadButton]} 
            onPress={() => handleDownload(item)}
          >
            <Text style={styles.buttonText}>Download</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Available Games</Text>
      <FlatList
        data={GAMES}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  item: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  list: {
    paddingBottom: 20,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  downloadButton: {
    backgroundColor: '#28a745',
  },
  playButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default GamesListScreen;
