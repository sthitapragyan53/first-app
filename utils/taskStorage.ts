import AsyncStorage from "@react-native-async-storage/async-storage";

const TASK_KEY = "TASKS";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

export async function saveTasks(tasks: Task[]) {
  await AsyncStorage.setItem(TASK_KEY, JSON.stringify(tasks));
}

export async function getTasks(): Promise<Task[]> {
  const data = await AsyncStorage.getItem(TASK_KEY);
  return data ? JSON.parse(data) : [];
}
