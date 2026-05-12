import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function InformacoesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Informações</Text>

        <Text style={styles.sectionTitle}>Dados do Aluno</Text>
        <Text style={styles.item}>Nome: Gustavo</Text>
        <Text style={styles.item}>Curso: Desenvolvimento de Sistemas</Text>
        <Text style={styles.item}>Matrícula: 34225454</Text>
        <Text style={styles.item}>Turno: Manhã</Text>

        <Text style={styles.sectionTitle}>Sobre o Curso</Text>
        <Text style={styles.item}>Duração: 18 meses</Text>
        <Text style={styles.item}>Modalidade: Presencial</Text>
        <Text style={styles.item}>Carga Horária: 1.200h</Text>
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
  item: { fontSize: 16, color: '#fff', marginBottom: 8 },
});
