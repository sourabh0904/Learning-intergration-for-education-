import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Button, Text, ActivityIndicator } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import ActivityModal from '../components/ActivityModal';

const VideoPlayerScreen = ({ route }) => {
  const { topic } = route.params;
  const video = useRef(null);
  const [status, setStatus] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [lastTriggeredMinute, setLastTriggeredMinute] = useState(0);

  const handlePlaybackStatusUpdate = (status) => {
    if (!status.isLoaded) return;
    setStatus(status);

    const positionMillis = status.positionMillis;
    const currentMinute = Math.floor(positionMillis / 60000);

    // Check if we reached a new minute mark (1, 2, 3...) and haven't triggered it yet
    if (currentMinute > 0 && currentMinute > lastTriggeredMinute) {
      if (status.isPlaying) {
        video.current.pauseAsync();
        setModalVisible(true);
        setLastTriggeredMinute(currentMinute);
      }
    }
  };

  const handleActivityComplete = () => {
    setModalVisible(false);
    video.current.playAsync();
  };

  return (
    <View style={styles.container}>
      <Video
        ref={video}
        style={styles.video}
        source={{
          uri: topic.videoUrl,
        }}
        useNativeControls={!modalVisible} // Disable controls when modal is open to prevent seeking/playing
        resizeMode={ResizeMode.CONTAIN}
        isLooping={false}
        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
        shouldPlay={true}
        onError={(error) => console.log("Video Error:", error)}
      />
      
      {(!status.isLoaded || status.isBuffering) && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      
      <ActivityModal 
        visible={modalVisible} 
        onComplete={handleActivityComplete} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
  },
  video: {
    alignSelf: 'center',
    width: '100%',
    height: 300,
    backgroundColor: 'black', // Visual debug: ensure area is visible
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
});

export default VideoPlayerScreen;
