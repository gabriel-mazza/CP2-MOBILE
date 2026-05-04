import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TaskStackParamList } from '../../types/navigation';
import { useTaskContext } from '../../context/TaskContext';
import { useTheme } from '../../context/ThemeContext';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { TaskStatus, TaskPriority } from '../../types/task';
import { api, Category } from '../../services/api';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskForm'>;
  route: RouteProp<TaskStackParamList, 'TaskForm'>;
};

const statusOptions: { label: string; value: TaskStatus }[] = [
  { label: 'Pendente', value: 'pendente' },
  { label: 'Em andamento', value: 'em_andamento' },
  { label: 'Concluída', value: 'concluida' },
];

const priorityOptions: { label: string; value: TaskPriority }[] = [
  { label: 'Baixa', value: 'baixa' },
  { label: 'Média', value: 'media' },
  { label: 'Alta', value: 'alta' },
];

const categoryIcons: Record<string, string> = {
  smartphones: '📱',
  laptops: '💻',
  fragrances: '🌸',
  skincare: '🧴',
  groceries: '🛒',
  'home-decoration': '🏠',
  furniture: '🪑',
  tops: '👕',
  'womens-dresses': '👗',
  'womens-shoes': '👠',
  'mens-shirts': '👔',
  'mens-shoes': '👟',
  'mens-watches': '⌚',
  'womens-watches': '💎',
  'womens-bags': '👜',
  'womens-jewellery': '💍',
  sunglasses: '🕶️',
  automotive: '🚗',
  motorcycle: '🏍️',
  lighting: '💡',
};

export function TaskFormScreen({ navigation, route }: Props) {
  const { taskId } = route.params ?? {};
  const { addTask, updateTask, getTaskById } = useTaskContext();
  const { colors } = useTheme();

  const editTask = taskId ? getTaskById(taskId) : undefined;

  const [title, setTitle] = useState(editTask?.title ?? '');
  const [description, setDescription] = useState(editTask?.description ?? '');
  const [status, setStatus] = useState<TaskStatus>(editTask?.status ?? 'pendente');
  const [priority, setPriority] = useState<TaskPriority>(editTask?.priority ?? 'media');
  const [category, setCategory] = useState(editTask?.category ?? '');
  const [categoryIcon, setCategoryIcon] = useState(editTask?.categoryIcon ?? '📌');
  const [titleError, setTitleError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [catLoading, setCatLoading] = useState(true);

  useEffect(() => {
    api
      .getCategories()
      .then(setCategories)
      .catch(() => {})
      .finally(() => setCatLoading(false));
  }, []);

  const handleSave = async () => {
    if (!title.trim()) {
      setTitleError('O título é obrigatório.');
      return;
    }
    setTitleError('');
    setIsSaving(true);
    try {
      if (editTask) {
        await updateTask(editTask.id, { title, description, status, priority, category, categoryIcon });
      } else {
        await addTask({ title, description, status, priority, category, categoryIcon });
      }
      Alert.alert('Sucesso', editTask ? 'Tarefa atualizada!' : 'Tarefa criada!');
      navigation.goBack();
    } finally {
      setIsSaving(false);
    }
  };

  const selectCategory = (cat: Category) => {
    setCategory(cat.name);
    setCategoryIcon(categoryIcons[cat.slug] ?? '📌');
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: colors.text }]}>
        {editTask ? 'Editar Tarefa' : 'Nova Tarefa'}
      </Text>

      <CustomInput
        label="Título *"
        value={title}
        onChangeText={setTitle}
        placeholder="Digite o título"
        error={titleError}
      />
      <CustomInput
        label="Descrição"
        value={description}
        onChangeText={setDescription}
        placeholder="Descreva a tarefa..."
        multiline
        numberOfLines={4}
      />

      {/* Status */}
      <Text style={[styles.label, { color: colors.textSecondary }]}>Status</Text>
      <View style={styles.chipRow}>
        {statusOptions.map((o) => (
          <TouchableOpacity
            key={o.value}
            style={[
              styles.chip,
              { borderColor: colors.primary },
              status === o.value && { backgroundColor: colors.primary },
            ]}
            onPress={() => setStatus(o.value)}
          >
            <Text style={{ color: status === o.value ? '#FFF' : colors.primary, fontWeight: '600', fontSize: 13 }}>
              {o.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Priority */}
      <Text style={[styles.label, { color: colors.textSecondary }]}>Prioridade</Text>
      <View style={styles.chipRow}>
        {priorityOptions.map((o) => (
          <TouchableOpacity
            key={o.value}
            style={[
              styles.chip,
              { borderColor: colors.primary },
              priority === o.value && { backgroundColor: colors.primary },
            ]}
            onPress={() => setPriority(o.value)}
          >
            <Text style={{ color: priority === o.value ? '#FFF' : colors.primary, fontWeight: '600', fontSize: 13 }}>
              {o.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Category from API */}
      <Text style={[styles.label, { color: colors.textSecondary }]}>Categoria</Text>
      {catLoading ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {categories.slice(0, 12).map((cat) => (
            <TouchableOpacity
              key={cat.slug}
              style={[
                styles.catChip,
                { borderColor: colors.border, backgroundColor: colors.card },
                category === cat.name && { borderColor: colors.primary, backgroundColor: colors.primaryLight },
              ]}
              onPress={() => selectCategory(cat)}
            >
              <Text style={styles.catIcon}>{categoryIcons[cat.slug] ?? '📌'}</Text>
              <Text style={[styles.catName, { color: colors.text }]} numberOfLines={1}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {category ? (
        <Text style={[styles.selectedCat, { color: colors.primary }]}>
          Selecionada: {categoryIcon} {category}
        </Text>
      ) : null}

      <CustomButton
        title={editTask ? 'Salvar alterações' : 'Criar tarefa'}
        onPress={handleSave}
        isLoading={isSaving}
        style={styles.btn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '500', marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 20, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  catScroll: { marginBottom: 12 },
  catChip: {
    padding: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    marginRight: 10,
    width: 80,
  },
  catIcon: { fontSize: 24 },
  catName: { fontSize: 11, marginTop: 4, textAlign: 'center' },
  selectedCat: { fontSize: 13, fontWeight: '600', marginBottom: 20 },
  btn: { marginTop: 8 },
});
