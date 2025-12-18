import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  TextInput,
  Animated,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { saveTasks, getTasks, Task } from "@/utils/taskStorage";

export default function TasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editedTitle, setEditedTitle] = useState("");

  /* 🔹 Animation values */
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  /* Load tasks */
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const stored = await getTasks();
    setTasks(stored);
  };

  /* ⭐ Add task */
  const addTask = async () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: "New task",
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newTask, ...tasks];
    setTasks(updated);
    await saveTasks(updated);
  };

  /* Toggle complete */
  const toggleTask = async (id: string) => {
    const updated = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );
    setTasks(updated);
    await saveTasks(updated);
  };

  /* 🗑 Delete task */
  const deleteTask = async (id: string) => {
    const updated = tasks.filter(task => task.id !== id);
    setTasks(updated);
    await saveTasks(updated);
  };

  /* 🧹 Clear completed */
  const clearCompleted = async () => {
    const updated = tasks.filter(task => !task.completed);
    setTasks(updated);
    await saveTasks(updated);
  };

  /* ✏️ Open edit modal */
  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setEditedTitle(task.title);
    setModalVisible(true);

    opacityAnim.setValue(0);
    scaleAnim.setValue(0.9);

    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  };

  /* Close modal */
  const closeModal = () => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setModalVisible(false);
      setEditingTask(null);
    });
  };

  /* Save edit */
  const saveEdit = async () => {
    if (!editingTask) return;

    const updated = tasks.map(task =>
      task.id === editingTask.id
        ? { ...task, title: editedTitle }
        : task
    );

    setTasks(updated);
    await saveTasks(updated);
    closeModal();
  };

  /* Render task */
  const renderTask = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={styles.taskCard}
      activeOpacity={0.85}
      onPress={() => openEditModal(item)}
    >
      {/* Checkbox */}
      <TouchableOpacity
        onPress={() => toggleTask(item.id)}
        style={[
          styles.checkbox,
          item.completed && styles.checked,
        ]}
      >
        {item.completed && (
          <Ionicons name="checkmark" size={16} color="#fff" />
        )}
      </TouchableOpacity>

      {/* Task text */}
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.taskText,
            item.completed && styles.completedText,
          ]}
        >
          {item.title}
        </Text>
        <Text style={styles.dateText}>
          created on {item.createdAt}
        </Text>
      </View>

      {/* 🗑 Delete */}
      <TouchableOpacity
        onPress={() => deleteTask(item.id)}
        style={styles.deleteBtn}
      >
        <Ionicons name="trash-outline" size={18} color="#333" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Tasks</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} />
        </TouchableOpacity>
      </View>

      {/* Clear completed */}
      {tasks.some(t => t.completed) && (
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={clearCompleted}
        >
          <Text style={styles.clearText}>Clear completed</Text>
        </TouchableOpacity>
      )}

      {/* List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={{ paddingBottom: 140 }}
      />

      {/* ⭐ Add button */}
      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Image
          source={require("../assets/images/star.png")}
          style={styles.starIcon}
        />
      </TouchableOpacity>

      {/* ✨ Edit Modal */}
      <Modal transparent visible={modalVisible} animationType="none">
        <Animated.View
          style={[
            styles.modalOverlay,
            { opacity: opacityAnim },
          ]}
        >
          <Animated.View
            style={[
              styles.modalCard,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Text style={styles.modalTitle}>Edit task</Text>

            <TextInput
              value={editedTitle}
              onChangeText={setEditedTitle}
              style={styles.modalInput}
              autoFocus
            />

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={closeModal}>
                <Text style={styles.cancel}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={saveEdit}>
                <Text style={styles.save}>Save</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>

    </View>
  );
}
/// styles ///////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F4",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
  },

  clearBtn: {
    alignSelf: "flex-end",
    marginBottom: 10,
  },

  clearText: {
    fontSize: 13,
    color: "#888",
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#9E9E9E",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },

  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  checked: {
    backgroundColor: "#333",
  },

  taskText: {
    fontSize: 16,
    fontWeight: "500",
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#555",
  },

  dateText: {
    fontSize: 11,
    color: "#333",
    marginTop: 4,
  },

  deleteBtn: {
    padding: 6,
  },

  addButton: {
    position: "absolute",
    bottom: 30,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#EAF6EA",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },

  starIcon: {
    width: 32,
    height: 32,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    width: "80%",
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  modalInput: {
    borderBottomWidth: 1,
    borderColor: "#CCC",
    paddingVertical: 8,
    fontSize: 16,
  },

  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
    gap: 20,
  },

  cancel: {
    color: "#888",
  },

  save: {
    color: "#000",
    fontWeight: "600",
  },
});
