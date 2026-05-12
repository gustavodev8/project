import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function InformacoesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Informações</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Dados do Aluno</Text>
          <Text style={styles.cardText}>Nome: Gustavo</Text>
          <Text style={styles.cardText}>Curso: Desenvolvimento de Sistemas</Text>
          <Text style={styles.cardText}>Matrícula: 34225454</Text>
          <Text style={styles.cardText}>Turno: Manhã</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sobre o Curso</Text>
          <Text style={styles.cardText}>Duração: 18 meses</Text>
          <Text style={styles.cardText}>Modalidade: Presencial</Text>
          <Text style={styles.cardText}>Carga Horária: 1.200h</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#1565C0',
    paddingTop: 56,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backBtn: { marginBottom: 8 },
  backText: { color: '#fff', fontSize: 15, opacity: 0.9 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  content: { padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#1565C0', marginBottom: 12 },
  cardText: { fontSize: 15, color: '#333', marginBottom: 6 },
});
