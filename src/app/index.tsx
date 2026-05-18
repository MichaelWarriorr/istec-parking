import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';

// O ".." faz o código sair da pasta "app", ficando no "src"
// E depois entra na pasta "screens" para encontrar o ficheiro
import MapaScreen from '../screens/MapaScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <MapaScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
