import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

interface ImageResult {
  uri: string;
  base64: string | null;
}

interface UseCameraResult {
  image: string | null;
  base64: string | null;
  isLoading: boolean;
  takePhoto: () => Promise<ImageResult | null>;
  pickImage: () => Promise<ImageResult | null>;
  clearImage: () => void;
}

export function useCamera(): UseCameraResult {
  const [image, setImage] = useState<string | null>(null);
  const [base64, setBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'カメラの許可が必要です',
        '食事の写真を撮影するにはカメラへのアクセスを許可してください。',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '写真へのアクセスが必要です',
        '食事の写真を選択するには写真ライブラリへのアクセスを許可してください。',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const takePhoto = async (): Promise<ImageResult | null> => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return null;

    setIsLoading(true);
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        const imageBase64 = result.assets[0].base64 || null;
        setImage(uri);
        setBase64(imageBase64);
        return { uri, base64: imageBase64 };
      }
      return null;
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('エラー', '写真の撮影中にエラーが発生しました。');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const pickImage = async (): Promise<ImageResult | null> => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return null;

    setIsLoading(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        const imageBase64 = result.assets[0].base64 || null;
        setImage(uri);
        setBase64(imageBase64);
        return { uri, base64: imageBase64 };
      }
      return null;
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('エラー', '写真の選択中にエラーが発生しました。');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setBase64(null);
  };

  return {
    image,
    base64,
    isLoading,
    takePhoto,
    pickImage,
    clearImage,
  };
}
