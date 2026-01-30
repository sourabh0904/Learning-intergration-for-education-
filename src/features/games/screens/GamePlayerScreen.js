import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import * as FileSystem from 'expo-file-system/legacy';

const GamePlayerScreen = ({ route }) => {
  const { game, localPath } = route.params;
  const [htmlContent, setHtmlContent] = useState(null);

  useEffect(() => {
    const loadGameContent = async () => {
      try {
        const content = await FileSystem.readAsStringAsync(localPath);
        setHtmlContent(content);
      } catch (err) {
        console.error("Failed to read game file", err);
      }
    };
    loadGameContent();
  }, [localPath]);

  if (!htmlContent) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent, baseUrl: localPath.substring(0, localPath.lastIndexOf('/') + 1) }}
        style={{ flex: 1 }}
        allowFileAccess={true}
        allowFileAccessFromFileURLs={true}
        allowUniversalAccessFromFileURLs={true}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default GamePlayerScreen;
