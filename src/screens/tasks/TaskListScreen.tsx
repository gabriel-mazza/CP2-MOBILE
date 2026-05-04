import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TaskStackParamList } from '../../types/navigation';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../context/ThemeContext';
import { Header } from '../../components/Header';
import { TaskCard } from '../../components/TaskCard';
import { FilterBar } from '../../components/FilterBar';
import { EmptyState } from '../../components/EmptyState';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskList'>;
};

export function TaskListScreen({ navigation }: Props) {
  const { filteredTasks, activeFilter, setActiveFilter, isLoading } = useTasks();
  const { colors } = useTheme();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <Header title="Tarefas" />
      <FilterBar active={activeFilter} onChange={setActiveFilter} />
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })} />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Sem tarefas"
            message={
              activeFilter === 'all'
                ? 'Nenhuma tarefa cadastrada ainda.'
                : 'Nenhuma tarefa com este filtro.'
            }
          />
        }
        contentContainerStyle={filteredTasks.length === 0 ? styles.emptyContent : styles.content}
      />
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('TaskForm', {})}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingBottom: 100 },
  emptyContent: { flex: 1 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: { color: '#FFF', fontSize: 28, lineHeight: 32 },
});
