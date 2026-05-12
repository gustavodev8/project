import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { useRouter } from 'expo-router';

const portais = [
  { nome: 'Portal do Aluno', descricao: 'Acesse notas, faltas e boletim', url: 'https://www.sp.senai.br' },
  { nome: 'EAD SENAI', descricao: 'Plataforma de cursos online', url: 'https://ead.senai.br' },
  { nome: 'Biblioteca Virtual', descricao: 'Acervo digital e materiais', url: 'https://www.sp.senai.br' },
  { nome: 'Portal de Estágios', descricao: 'Vagas e oportunidades', url: 'https://www.sp.senai.br' },
];

export default function PortaisScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Portais</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {portais.map((p, i) => (
          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => Linking.openURL(p.url)}
            activeOpacity={0.7}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.cardIconText}>🌐</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardNome}>{p.nome}</Text>
              <Text style={styles.cardDesc}>{p.descricao}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#6A1B9A',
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
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EDE7F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardIconText: { fontSize: 22 },
  cardBody: { flex: 1 },
  cardNome: { fontSize: 15, fontWeight: '700', color: '#333' },
  cardDesc: { fontSize: 13, color: '#777', marginTop: 2 },
  arrow: { fontSize: 22, color: '#6A1B9A', fontWeight: '600' },
});
