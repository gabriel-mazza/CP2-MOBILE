import { useState } from 'react';
import { TaskStatus } from '../types/task';
import { useTaskContext } from '../context/TaskContext';

export function useTasks() {
  const context = useTaskContext();
  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'all'>('all');

  const filteredTasks = context.filterTasks(activeFilter);

  return {
    ...context,
    activeFilter,
    setActiveFilter,
    filteredTasks,
  };
}
