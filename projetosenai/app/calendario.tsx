import { StyleSheet, View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const eventos = [
  {
    mes: 'Fevereiro 2025',
    itens: [
      { data: '03/02', descricao: 'Início do ano letivo' },
      { data: '11/02', descricao: 'Carnaval — sem aula' },
      { data: '12/02', descricao: 'Carnaval — sem aula' },
    ],
  },
  {
    mes: 'Março 2025',
    itens: [
      { data: '07/03', descricao: 'Entrega de trabalhos bimestrais' },
      { data: '28/03', descricao: 'Semana de provas — 1º bimestre' },
    ],
  },
  {
    mes: 'Abril 2025',
    itens: [
      { data: '18/04', descricao: 'Sexta-feira Santa — sem aula' },
      { data: '21/04', descricao: 'Tiradentes — sem aula' },
      { data: '30/04', descricao: 'Encerramento do 1º bimestre' },
    ],
  },
  {
    mes: 'Maio 2025',
    itens: [
      { data: '01/05', descricao: 'Dia do Trabalho — sem aula' },
      { data: '05/05', descricao: 'Início do 2º bimestre' },
    ],
  },
  {
    mes: 'Junho 2025',
    itens: [
      { data: '12/06', descricao: 'Semana de provas — 2º bimestre' },
      { data: '19/06', descricao: 'Corpus Christi — sem aula' },
      { data: '24/06', descricao: 'São João — sem aula' },
      { data: '30/06', descricao: 'Recesso de julho' },
    ],
  },
  {
    mes: 'Julho 2025',
    itens: [
      { data: '01/07 – 18/07', descricao: 'Férias de julho' },
      { data: '21/07', descricao: 'Retorno às aulas — 3º bimestre' },
    ],
  },
  {
    mes: 'Agosto 2025',
    itens: [
      { data: '11/08', descricao: 'Entrega de trabalhos bimestrais' },
    ],
  },
  {
    mes: 'Setembro 2025',
    itens: [
      { data: '07/09', descricao: 'Independência do Brasil — sem aula' },
      { data: '22/09', descricao: 'Semana de provas — 3º bimestre' },
      { data: '30/09', descricao: 'Encerramento do 3º bimestre' },
    ],
  },
  {
    mes: 'Outubro 2025',
    itens: [
      { data: '01/10', descricao: 'Início do 4º bimestre' },
      { data: '12/10', descricao: 'Nossa Senhora Aparecida — sem aula' },
    ],
  },
  {
    mes: 'Novembro 2025',
    itens: [
      { data: '02/11', descricao: 'Finados — sem aula' },
      { data: '15/11', descricao: 'Proclamação da República — sem aula' },
      { data: '20/11', descricao: 'Consciência Negra — sem aula' },
      { data: '24/11', descricao: 'Semana de provas — 4º bimestre' },
    ],
  },
  {
    mes: 'Dezembro 2025',
    itens: [
      { data: '05/12', descricao: 'Encerramento do ano letivo' },
      { data: '08/12', descricao: 'Cerimônia de formatura' },
    ],
  },
];

export default function CalendarioScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>{'< Voltar'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Calendário Acadêmico</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {eventos.map((bloco) => (
          <View key={bloco.mes} style={styles.bloco}>
            <Text style={styles.mes}>{bloco.mes}</Text>
            {bloco.itens.map((item, i) => (
              <View key={i} style={styles.item}>
                <Text style={styles.data}>{item.data}</Text>
                <Text style={styles.descricao}>{item.descricao}</Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#0047AB',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  backButton: {
    marginBottom: 8,
  },
  backText: {
    color: '#ffffff',
    fontSize: 14,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  scroll: {
    padding: 20,
    gap: 20,
  },
  bloco: {
    marginBottom: 16,
  },
  mes: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  item: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  data: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
    width: 100,
  },
  descricao: {
    color: '#ffffff',
    fontSize: 13,
    flex: 1,
  },
});
