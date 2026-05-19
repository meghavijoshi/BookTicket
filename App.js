import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './Screens/HomeScreen';
import StackNavigator from './StackNavigator';
import { MovieContext } from './Context';

export default function App() {
  return (
    <View style={styles.container}>
      <MovieContext>
      <StackNavigator/>
      <StatusBar style="auto" />
      </MovieContext>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
 
  },
});
