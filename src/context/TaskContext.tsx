import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, TaskStatus } from '../types/task';
import { taskStorage } from '../services/taskStorage';
import { generateId } from '../utils/generateId';

interface TaskContextData {
  tasks: Task[];
  isLoading: boolean;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getTaskById: (id: string) => Task | undefined;
  filterTasks: (status: TaskStatus | 'all') => Task[];
}

const TaskContext = createContext<TaskContextData>({} as TaskContextData);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    taskStorage.getTasks().then((stored) => {
      setTasks(stored);
      setIsLoading(false);
    });
  }, []);

  const persist = async (updated: Task[]) => {
    setTasks(updated);
    await taskStorage.saveTasks(updated);
  };

  const addTask = async (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newTask: Task = { ...data, id: generateId(), createdAt: now, updatedAt: now };
    await persist([...tasks, newTask]);
  };

  const updateTask = async (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
    );
    await persist(updated);
  };

  const deleteTask = async (id: string) => {
    await persist(tasks.filter((t) => t.id !== id));
  };

  const getTaskById = (id: string) => tasks.find((t) => t.id === id);

  const filterTasks = (status: TaskStatus | 'all') =>
    status === 'all' ? tasks : tasks.filter((t) => t.status === status);

  return (
    <TaskContext.Provider
      value={{ tasks, isLoading, addTask, updateTask, deleteTask, getTaskById, filterTasks }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTaskContext = () => useContext(TaskContext);
