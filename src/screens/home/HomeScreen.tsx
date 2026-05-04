import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useTaskContext } from '../../context/TaskContext';
import { Header } from '../../components/Header';
import { api, Quote } from '../../services/api';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../../types/navigation';

type Props = {
  navigation: BottomTabNavigationProp<TabParamList, 'Home'>;
};

export function HomeScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { user, treatment } = useAuth();
  const { tasks } = useTaskContext();

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState('');

  const fetchQuote = () => {
    setQuoteLoading(true);
    setQuoteError('');
    api
      .getMotivationalQuote()
      .then(setQuote)
      .catch(() => setQuoteError('Não foi possível carregar a frase.'))
      .finally(() => setQuoteLoading(false));
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const pending = tasks.filter((t) => t.status === 'pendente').length;
  const inProgress = tasks.filter((t) => t.status === 'em_andamento').length;
  const done = tasks.filter((t) => t.status === 'concluida').length;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <Header title="Home" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.welcome, { color: colors.text }]}>
          Olá, {treatment} {user?.name}! 👋
        </Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Pendentes', value: pending, color: colors.warning },
            { label: 'Em andamento', value: inProgress, color: colors.info },
            { label: 'Concluídas', value: done, color: colors.success },
          ].map((s) => (
            <View
              key={s.label}
              style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quote */}
        <View style={[styles.quoteCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary + '33' }]}>
          <Text style={[styles.quoteTitle, { color: colors.primary }]}>💡 Frase do dia</Text>
          {quoteLoading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: 8 }} />
          ) : quoteError ? (
            <View>
              <Text style={[styles.quoteError, { color: colors.error }]}>{quoteError}</Text>
              <TouchableOpacity onPress={fetchQuote}>
                <Text style={[styles.retry, { color: colors.primary }]}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={[styles.quoteText, { color: colors.text }]}>"{quote?.quote}"</Text>
              <Text style={[styles.quoteAuthor, { color: colors.textSecondary }]}>
                — {quote?.author}
              </Text>
            </>
          )}
        </View>

        <TouchableOpacity
          style={[styles.goTasks, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Tasks')}
        >
          <Text style={styles.goTasksText}>Ver todas as tarefas →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20 },
  welcome: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  statValue: { fontSize: 26, fontWeight: '800' },
  statLabel: { fontSize: 11, marginTop: 2, textAlign: 'center' },
  quoteCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  quoteTitle: { fontSize: 14, fontWeight: '700', marginBottom: 8 },
  quoteText: { fontSize: 15, lineHeight: 22, fontStyle: 'italic' },
  quoteAuthor: { fontSize: 13, marginTop: 8 },
  quoteError: { fontSize: 13 },
  retry: { fontSize: 13, fontWeight: '600', marginTop: 8 },
  goTasks: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  goTasksText: { color: '#FFF', fontWeight: '600', fontSize: 15 },
});
