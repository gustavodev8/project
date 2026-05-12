import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

const parcelas = [
  { mes: 'Março 2025', valor: 'R$ 350,00', status: 'Pago' },
  { mes: 'Abril 2025', valor: 'R$ 350,00', status: 'Pago' },
  { mes: 'Maio 2025', valor: 'R$ 350,00', status: 'Pendente' },
  { mes: 'Junho 2025', valor: 'R$ 350,00', status: 'Pendente' },
];

export default function FinanceiroScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Financeiro</Text>

        <Text style={styles.sectionTitle}>Mensalidade</Text>
        <Text style={styles.item}>Valor: R$ 350,00</Text>
        <Text style={styles.item}>Próximo vencimento: 10/05/2025</Text>

        <Text style={styles.sectionTitle}>Histórico de Parcelas</Text>
        {parcelas.map((p, i) => (
          <Text key={i} style={styles.item}>
            {p.mes}  —  {p.valor}  —  {p.status}
          </Text>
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
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#fff', opacity: 0.7, marginTop: 24, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 },
  item: { fontSize: 16, color: '#fff', marginBottom: 8 },
});
