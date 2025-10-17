import React, { useState, useEffect } from 'react';
import { Button, View, Image, Text } from 'react-native';
import { Camera } from 'expo-camera';
import * as FileSystem from 'expo-file-system';

const CaptureImage = ({ onCapture }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [camera, setCamera] = useState(null);
  const [photoUri, setPhotoUri] = useState(null);

  // Solicitar permissão para acessar a câmera
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (camera) {
      const photo = await camera.takePictureAsync();
      setPhotoUri(photo.uri);
      onCapture(photo.uri); 
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera style={{ flex: 1 }} ref={setCamera}>
        <Button title="Take Picture" onPress={takePicture} />
      </Camera>
      {photoUri && <Image source={{ uri: photoUri }} style={{ width: 200, height: 200 }} />}
    </View>
  );
};

export default CaptureImage;
