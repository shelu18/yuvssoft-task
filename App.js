import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import DynamicTabScreen from './src/screens/DynamicTabScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <DynamicTabScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
