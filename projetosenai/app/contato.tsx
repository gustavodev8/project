import { StyleSheet, Text, TouchableOpacity, ScrollView, SafeAreaView, Linking } from 'react-native';
import { useRouter } from 'expo-router';

export default function ContatoScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Contato</Text>

        <Text style={styles.sectionTitle}>SENAI Bahia</Text>
        <Text style={styles.item}>Endereço: Av. Luis Viana Filho, 6775 — Paralela, Salvador, BA</Text>
        <Text style={styles.item}>Horário: Seg a Sex 07h–22h / Sáb 07h–13h</Text>

        <TouchableOpacity onPress={() => Linking.openURL('tel:+557132729500')}>
          <Text style={[styles.item, styles.link]}>Telefone: (71) 3272-9500</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Linking.openURL('mailto:atendimento@fieb.org.br')}>
          <Text style={[styles.item, styles.link]}>E-mail: atendimento@fieb.org.br</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Linking.openURL('https://wa.me/557132729500')}>
          <Text style={[styles.item, styles.link]}>WhatsApp</Text>
        </TouchableOpacity>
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
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#fff', opacity: 0.7, marginTop: 24, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 },
  item: { fontSize: 16, color: '#fff', marginBottom: 12 },
  link: { textDecorationLine: 'underline' },
});
