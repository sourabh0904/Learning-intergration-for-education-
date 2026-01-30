import * as FileSystem from 'expo-file-system/legacy';

const GAMES_DIR = FileSystem.documentDirectory + 'games/';

export const ensureGamesDirectory = async () => {
  const dirInfo = await FileSystem.getInfoAsync(GAMES_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(GAMES_DIR, { intermediates: true });
  }
};

export const getGamePath = (gameId) => {
  return GAMES_DIR + gameId + '/index.html';
};

export const isGameDownloaded = async (gameId) => {
  const path = getGamePath(gameId);
  const info = await FileSystem.getInfoAsync(path);
  return info.exists;
};

export const downloadGame = async (gameId, url, onProgress) => {
  try {
    await ensureGamesDirectory();
    const gameDir = GAMES_DIR + gameId + '/';
    await FileSystem.makeDirectoryAsync(gameDir, { intermediates: true });

    const fileUri = gameDir + 'index.html';

    const downloadResumable = FileSystem.createDownloadResumable(
      url,
      fileUri,
      {},
      (downloadProgress) => {
        const progress =
          downloadProgress.totalBytesWritten /
          downloadProgress.totalBytesExpectedToWrite;
        if (onProgress) onProgress(progress);
      }
    );

    const { uri } = await downloadResumable.downloadAsync();
    console.log('Finished downloading to ', uri);
    return uri;
  } catch (e) {
    console.error(e);
    throw e;
  }
};
