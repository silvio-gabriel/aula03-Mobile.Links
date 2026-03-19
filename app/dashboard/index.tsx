import { StatusBar } from 'expo-status-bar';
import { Text, View, Image } from 'react-native';
import { styles } from '../css/style';
import { Link } from 'expo-router';

export default function Dashboard() {
  return (
    <View style={styles.container}>
    <Image source={{uri: "https://media.tenor.com/bZeTlMDMYbIAAAAe/tiktok-emoji-meme.png"}} style={styles.imagem}/>
      <Text>Essa é a página de Dashboard</Text>
      <Link style={styles.botaoDash} href="/">Voltar</Link>
      <StatusBar style="auto" />
    </View>
  );
}
