import { StyleSheet, View, Text, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/senai-logo.png')}
        style={styles.logoTop}
        resizeMode="contain"
      />

      <Text style={styles.name}>Gustavo</Text>
      <Text style={styles.info}>Curso: Dev de Sistemas</Text>
      <Text style={styles.info}>Número: 34225454</Text>

      <Image
        source={require('@/assets/images/images1.png')}
        style={styles.logoBottom}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logoTop: {
    width: 200,
    height: 80,
    marginBottom: 20,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  info: {
    fontSize: 18,
    marginBottom: 6,
    color: '#444',
  },
  logoBottom: {
    width: 320,
    height: 180,
    marginTop: 20,
  },
});
