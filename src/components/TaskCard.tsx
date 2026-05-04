import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/task';
import { StatusBadge } from './StatusBadge';
import { useTheme } from '../context/ThemeContext';
import { formatDate } from '../utils/formatDate';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
}

export function TaskCard({ task, onPress }: TaskCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.row}>
        <Text style={styles.icon}>{task.categoryIcon}</Text>
        <View style={styles.info}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {task.title}
          </Text>
          <Text style={[styles.category, { color: colors.textSecondary }]}>{task.category}</Text>
        </View>
      </View>
      <View style={styles.badges}>
        <StatusBadge type="status" value={task.status} />
        <View style={{ width: 6 }} />
        <StatusBadge type="priority" value={task.priority} />
      </View>
      <Text style={[styles.date, { color: colors.textSecondary }]}>
        Criado: {formatDate(task.createdAt)}
      </Text>
      {task.updatedAt !== task.createdAt && (
        <Text style={[styles.date, { color: colors.textSecondary }]}>
          Atualizado: {formatDate(task.updatedAt)}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  icon: { fontSize: 28, marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  category: { fontSize: 12, marginTop: 2 },
  badges: { flexDirection: 'row', marginBottom: 8 },
  date: { fontSize: 11, marginTop: 2 },
});
