import imageCompression from 'browser-image-compression';

export const compressImage = async (file: File): Promise<File> => {
  const options = {
    maxSizeMB: 0.15,
    maxWidthOrHeight: 1200,
    fileType: 'image/webp' as const,
    useWebWorker: true,
    initialQuality: 0.75,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    console.log(`Original file size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Compressed file size: ${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`);
    return compressedFile;
  } catch (error) {
    console.error('Error compressing image:', error);
    throw error;
  }
};
