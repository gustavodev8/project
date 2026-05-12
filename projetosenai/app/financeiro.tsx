import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const parcelas = [
  { mes: 'Março 2025', valor: 'R$ 350,00', status: 'Pago', ok: true },
  { mes: 'Abril 2025', valor: 'R$ 350,00', status: 'Pago', ok: true },
  { mes: 'Maio 2025', valor: 'R$ 350,00', status: 'Pendente', ok: false },
  { mes: 'Junho 2025', valor: 'R$ 350,00', status: 'Pendente', ok: false },
];

export default function FinanceiroScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Financeiro</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.resumoCard}>
          <Text style={styles.resumoLabel}>Mensalidade</Text>
          <Text style={styles.resumoValor}>R$ 350,00</Text>
          <Text style={styles.resumoLabel}>Próximo vencimento: 10/05/2025</Text>
        </View>

        <Text style={styles.sectionTitle}>Histórico de Parcelas</Text>

        {parcelas.map((p, i) => (
          <View key={i} style={styles.parcelaRow}>
            <View>
              <Text style={styles.parcelaMes}>{p.mes}</Text>
              <Text style={styles.parcelaValor}>{p.valor}</Text>
            </View>
            <View style={[styles.badge, p.ok ? styles.badgeOk : styles.badgePendente]}>
              <Text style={styles.badgeText}>{p.status}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#2E7D32',
    paddingTop: 56,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backBtn: { marginBottom: 8 },
  backText: { color: '#fff', fontSize: 15, opacity: 0.9 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  content: { padding: 20 },
  resumoCard: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
  },
  resumoLabel: { color: '#C8E6C9', fontSize: 13, marginBottom: 4 },
  resumoValor: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginBottom: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 12 },
  parcelaRow: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  parcelaMes: { fontSize: 14, fontWeight: '600', color: '#333' },
  parcelaValor: { fontSize: 13, color: '#666', marginTop: 2 },
  badge: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4 },
  badgeOk: { backgroundColor: '#E8F5E9' },
  badgePendente: { backgroundColor: '#FFF3E0' },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#333' },
});
