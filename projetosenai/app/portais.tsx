import { StyleSheet, Text, TouchableOpacity, ScrollView, SafeAreaView, Linking } from 'react-native';
import { useRouter } from 'expo-router';

const portais = [
  { nome: 'Portal do Aluno SENAI Bahia', url: 'https://www.ba.senai.br' },
  { nome: 'EAD SENAI', url: 'https://ead.senai.br' },
  { nome: 'Biblioteca Virtual', url: 'https://www.ba.senai.br' },
  { nome: 'Portal de Estágios', url: 'https://www.ba.senai.br' },
];

export default function PortaisScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Portais</Text>

        {portais.map((p, i) => (
          <TouchableOpacity key={i} onPress={() => Linking.openURL(p.url)} activeOpacity={0.7}>
            <Text style={styles.link}>{p.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3a5fa0' },
  backBtn: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  backText: { color: '#fff', fontSize: 15, opacity: 0.85 },
  content: { paddingHorizontal: 28, paddingTop: 16, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '600', color: '#fff', marginBottom: 28 },
  link: { fontSize: 17, color: '#fff', marginBottom: 20, textDecorationLine: 'underline' },
});
