import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const buttons = [
  { label: 'Informações', icon: 'ℹ️', route: '/informacoes', color: '#1565C0' },
  { label: 'Financeiro', icon: '💰', route: '/financeiro', color: '#2E7D32' },
  { label: 'Portais', icon: '🌐', route: '/portais', color: '#6A1B9A' },
  { label: 'Contato', icon: '📞', route: '/contato', color: '#C62828' },
];

export default function HomeScreen() {
  const router = useRouter();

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

      <View style={styles.grid}>
        {buttons.map((btn) => (
          <TouchableOpacity
            key={btn.route}
            style={[styles.card, { backgroundColor: btn.color }]}
            onPress={() => router.push(btn.route as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardIcon}>{btn.icon}</Text>
            <Text style={styles.cardLabel}>{btn.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  logoTop: {
    width: 200,
    height: 80,
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#1A1A1A',
  },
  info: {
    fontSize: 16,
    marginBottom: 4,
    color: '#555',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 32,
    width: '100%',
    gap: 16,
  },
  card: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
  },
});
