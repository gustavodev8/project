import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { useRouter } from 'expo-router';

export default function ContatoScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Contato</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>SENAI - Unidade</Text>
          <TouchableOpacity
            style={styles.row}
            onPress={() => Linking.openURL('tel:+551132281600')}
          >
            <Text style={styles.rowIcon}>📞</Text>
            <View>
              <Text style={styles.rowLabel}>Telefone</Text>
              <Text style={styles.rowValue}>(11) 3228-1600</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => Linking.openURL('mailto:atendimento@sp.senai.br')}
          >
            <Text style={styles.rowIcon}>✉️</Text>
            <View>
              <Text style={styles.rowLabel}>E-mail</Text>
              <Text style={styles.rowValue}>atendimento@sp.senai.br</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.row}>
            <Text style={styles.rowIcon}>📍</Text>
            <View>
              <Text style={styles.rowLabel}>Endereço</Text>
              <Text style={styles.rowValue}>Av. Paulista, 1313{'\n'}São Paulo - SP</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.rowIcon}>🕐</Text>
            <View>
              <Text style={styles.rowLabel}>Horário de Atendimento</Text>
              <Text style={styles.rowValue}>Seg a Sex: 07h às 22h{'\n'}Sáb: 07h às 13h</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.whatsappBtn}
          onPress={() => Linking.openURL('https://wa.me/551132281600')}
          activeOpacity={0.8}
        >
          <Text style={styles.whatsappText}>💬  Falar pelo WhatsApp</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#C62828',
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
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#C62828', marginBottom: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    gap: 14,
  },
  rowIcon: { fontSize: 22, marginTop: 1 },
  rowLabel: { fontSize: 12, color: '#888', marginBottom: 2 },
  rowValue: { fontSize: 14, color: '#333', fontWeight: '500' },
  whatsappBtn: {
    backgroundColor: '#25D366',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  whatsappText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
