import { CameraView, useCameraPermissions } from 'expo-camera';
import type { BarcodeScanningResult} from 'expo-camera';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [barcode, setBarcode] = useState<BarcodeScanningResult>();
  const [scanning, setScanning] = useState<boolean>(true);
  const [permission, requestPermission] = useCameraPermissions();

  const handleOnBarcodeScanned = (data: BarcodeScanningResult): void => {
    if (scanning) {
      setBarcode(data)
      setScanning(false)
    }
  }

  const handleScanAgain = (): void => {
    setBarcode(undefined);
    setScanning(true);
  }

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera permissions are required to scan barcodes.</Text>
        <Button onPress={requestPermission} title="Grant permissions" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing={'back'}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"]
        }}
        onBarcodeScanned={handleOnBarcodeScanned}
      />
      <View style={styles.transparentContainer}>
        <View style={styles.barcodeContainer}>
          {barcode ? (
            <>
              <Text style={styles.text}>Barcode: {barcode.data}</Text>
              <Button title="Scan again" onPress={handleScanAgain}/>
            </>
          ) : (
            <Text style={styles.text}>Scanning...</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  transparentContainer: {
    position: 'absolute',
    bottom: 64,
    backgroundColor: 'transparent',
    width: '100%',
    display: 'flex',
    alignItems: 'center',    
  },
  barcodeContainer: {
    backgroundColor: '#00000088',
    padding: 20,
    borderRadius: 10,
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  text: {
    color: 'white',
    fontSize: 20,
  }
});
