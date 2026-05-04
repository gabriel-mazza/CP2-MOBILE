import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskStatus, TaskPriority } from '../types/task';
import { useTheme } from '../context/ThemeContext';

interface StatusBadgeProps {
  type: 'status' | 'priority';
  value: TaskStatus | TaskPriority;
}

const statusLabels: Record<TaskStatus, string> = {
  pendente: 'Pendente',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
};

const priorityLabels: Record<TaskPriority, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
};

export function StatusBadge({ type, value }: StatusBadgeProps) {
  const { colors } = useTheme();

  const getColor = () => {
    if (type === 'status') {
      const s = value as TaskStatus;
      if (s === 'concluida') return colors.success;
      if (s === 'em_andamento') return colors.info;
      return colors.warning;
    } else {
      const p = value as TaskPriority;
      if (p === 'alta') return colors.error;
      if (p === 'media') return colors.warning;
      return colors.success;
    }
  };

  const label =
    type === 'status'
      ? statusLabels[value as TaskStatus]
      : priorityLabels[value as TaskPriority];

  const color = getColor();

  return (
    <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color + '44' }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  text: { fontSize: 11, fontWeight: '600' },
});
