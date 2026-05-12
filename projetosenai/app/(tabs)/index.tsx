import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

const buttons = [
  { label: 'Informações', route: '/informacoes' },
  { label: 'Financeiro', route: '/financeiro' },
  { label: 'Portais', route: '/portais' },
  { label: 'Contato', route: '/contato' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>App Senai</Text>

        <View style={styles.buttonList}>
          {buttons.map((btn) => (
            <TouchableOpacity
              key={btn.route}
              style={styles.button}
              onPress={() => router.push(btn.route as any)}
              activeOpacity={0.75}
            >
              <Text style={styles.buttonText}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Projeto de estudo Alunos-DS-SENAI</Text>
        <Text style={styles.footerText}>Desenvolvido Por Gustavo Pereira Santana</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#1a2035',
  },
  container: {
    flex: 1,
    backgroundColor: '#5c8a6e',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 20,
  },
  title: {
    fontSize: 22,
    color: '#ffffff',
    fontWeight: '500',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  buttonList: {
    width: '100%',
    gap: 16,
  },
  button: {
    backgroundColor: '#7b96d4',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#e8c84a',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  footer: {
    backgroundColor: '#1a2035',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 4,
  },
  footerText: {
    color: '#c8a83a',
    fontSize: 13,
    fontWeight: '400',
  },
});
