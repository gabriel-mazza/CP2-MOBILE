import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TaskStackParamList } from '../../types/navigation';
import { useTaskContext } from '../../context/TaskContext';
import { useTheme } from '../../context/ThemeContext';
import { StatusBadge } from '../../components/StatusBadge';
import { CustomButton } from '../../components/CustomButton';
import { formatDate } from '../../utils/formatDate';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskDetail'>;
  route: RouteProp<TaskStackParamList, 'TaskDetail'>;
};

export function TaskDetailScreen({ navigation, route }: Props) {
  const { taskId } = route.params;
  const { getTaskById, deleteTask } = useTaskContext();
  const { colors } = useTheme();

  const task = getTaskById(taskId);

  if (!task) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary }}>Tarefa não encontrada.</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Excluir tarefa', 'Tem certeza que deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <View style={styles.iconRow}>
        <Text style={styles.icon}>{task.categoryIcon}</Text>
        <View>
          <Text style={[styles.category, { color: colors.textSecondary }]}>{task.category}</Text>
          <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>
        </View>
      </View>

      <View style={styles.badges}>
        <StatusBadge type="status" value={task.status} />
        <View style={{ width: 8 }} />
        <StatusBadge type="priority" value={task.priority} />
      </View>

      {task.description ? (
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Descrição</Text>
          <Text style={[styles.description, { color: colors.text }]}>{task.description}</Text>
        </View>
      ) : null}

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Datas</Text>
        <Text style={[styles.dateText, { color: colors.text }]}>
          Criado: {formatDate(task.createdAt)}
        </Text>
        <Text style={[styles.dateText, { color: colors.text }]}>
          Atualizado: {formatDate(task.updatedAt)}
        </Text>
      </View>

      <CustomButton
        title="Editar tarefa"
        onPress={() => navigation.navigate('TaskForm', { taskId: task.id })}
        style={styles.btn}
      />
      <CustomButton
        title="Excluir tarefa"
        onPress={handleDelete}
        variant="danger"
        style={styles.btn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  icon: { fontSize: 40, marginRight: 12 },
  category: { fontSize: 13 },
  title: { fontSize: 22, fontWeight: '700' },
  badges: { flexDirection: 'row', marginBottom: 20 },
  section: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 12, fontWeight: '600', marginBottom: 6 },
  description: { fontSize: 15, lineHeight: 22 },
  dateText: { fontSize: 13, marginBottom: 4 },
  btn: { marginBottom: 12 },
});
