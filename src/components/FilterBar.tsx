import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import { TaskStatus } from '../types/task';
import { useTheme } from '../context/ThemeContext';

type Filter = TaskStatus | 'all';

const filters: { label: string; value: Filter }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Pendentes', value: 'pendente' },
  { label: 'Em andamento', value: 'em_andamento' },
  { label: 'Concluídas', value: 'concluida' },
];

interface FilterBarProps {
  active: Filter;
  onChange: (filter: Filter) => void;
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {filters.map((f) => {
        const isActive = f.value === active;
        return (
          <TouchableOpacity
            key={f.value}
            style={[
              styles.chip,
              { borderColor: colors.primary },
              isActive
                ? { backgroundColor: colors.primary }
                : { backgroundColor: colors.primaryLight },
            ]}
            onPress={() => onChange(f.value)}
          >
            <Text
              style={[
                styles.chipText,
                { color: isActive ? '#FFF' : colors.primary },
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 12, gap: 8, flexDirection: 'row' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  chipText: { fontSize: 13, fontWeight: '600' },
});
