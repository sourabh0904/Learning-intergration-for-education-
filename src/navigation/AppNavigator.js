import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import TopicListScreen from '../features/video/screens/TopicListScreen';
import VideoPlayerScreen from '../features/video/screens/VideoPlayerScreen';
import GamesListScreen from '../features/games/screens/GamesListScreen';
import GamePlayerScreen from '../features/games/screens/GamePlayerScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Learning App' }} />
        <Stack.Screen name="TopicList" component={TopicListScreen} options={{ title: 'Topics' }} />
        <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} options={{ title: 'Watch Video' }} />
        <Stack.Screen name="GamesList" component={GamesListScreen} options={{ title: 'Offline Games' }} />
        <Stack.Screen name="GamePlayer" component={GamePlayerScreen} options={{ title: 'Play Game' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
