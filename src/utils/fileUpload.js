export const getAudioFileUrl = async (filename) => {
  try {
    return `/all-songs/${filename}`;
  } catch (error) {
    console.error('Error getting audio file URL:', error);
    return `/all-songs/${filename}`;
  }
};
