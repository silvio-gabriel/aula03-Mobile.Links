import { StatusBar } from 'expo-status-bar';
import { Text, View, Image } from 'react-native';
import { styles } from './css/style';
import { Link } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={{uri: "https://img.freepik.com/vetores-premium/emoticon-de-polegar-para-cima_1303870-11.jpg?semt=ais_hybrid&w=740&q=80"}} style={styles.imagem}/>
      <Text>Essa é a Página inicial</Text>
      <Link style={styles.botaoIni} href="/dashboard">Dashboard</Link>
      <StatusBar style="auto" />
    </View>
  );
}
