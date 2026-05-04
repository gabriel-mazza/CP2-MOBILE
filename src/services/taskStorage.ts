import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/task';

const TASKS_KEY = '@taskflow:tasks';

export const taskStorage = {
  async getTasks(): Promise<Task[]> {
    try {
      const json = await AsyncStorage.getItem(TASKS_KEY);
      return json ? (JSON.parse(json) as Task[]) : [];
    } catch {
      return [];
    }
  },

  async saveTasks(tasks: Task[]): Promise<void> {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },

  async clearTasks(): Promise<void> {
    await AsyncStorage.removeItem(TASKS_KEY);
  },
};
