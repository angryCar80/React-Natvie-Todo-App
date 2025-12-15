import {
  FlatList,
  Alert,
  TextInput,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import CustomButton from "./CustomButton";
import CheckBox from "@react-native-community/checkbox";

type Task = {
  id: string;
  name: string;
  done: boolean;
};

export default function Home() {
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    const trimmed = taskName.trim();
    if (!trimmed) {
      Alert.alert("Error", "Task name cannot be empty");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      name: trimmed,
      done: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTaskName("");
  };

  const togggleDone = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };
  const renderItem = ({ item }: { item: Task }) => {
    return (
      <View style={styles.TasksContainer}>
        <CheckBox value={item.done} onValueChange={() => togggleDone(item.id)}>
          <Text style={[styles.taskName, item.done && styles.taskDone]}>
            {item.name}
          </Text>
        </CheckBox>
        <CustomButton containerStyle={styles.DeleteBtn} variant="secondary">
          <Text style={styles.DeleteBtnText}>Delete</Text>
        </CustomButton>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text>Welcome to React Native!</Text>
      <TextInput
        style={styles.inputStyle}
        placeholder="Enter your task"
        value={taskName}
        onChangeText={setTaskName}
        returnKeyType="done"
      />
      <CustomButton
        containerStyle={styles.buttonContainer}
        variant="primary"
        size="medium"
        onPress={addTask}
      >
        <Text style={styles.buttonText}>Add Task</Text>
      </CustomButton>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.TasksContainer}>
            <CheckBox
              value={item.done}
              onValueChange={() => togggleDone(item.id)}
            >
              <Text style={[styles.taskName, item.done && styles.taskDone]}>
                {item.name}
              </Text>
            </CheckBox>
            <CustomButton containerStyle={styles.DeleteBtn} variant="secondary">
              <Text style={styles.DeleteBtnText}>Delete</Text>
            </CustomButton>
          </View>
        )}
        contentContainerStyle={styles.TasksContainer}
        ListEmptyComponent={<Text style={{ color: "gray" }}>No tasks yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginLeft: 10,
    marginTop: 10,
  },
  inputStyle: {
    borderWidth: 1,
    fontWeight: "bold",
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    opacity: 0.9,
    width: "80%",
    marginTop: 10,
  },
  buttonContainer: {
    backgroundColor: "black",
    padding: 10,
    borderRadius: 5,
    width: "30%",
    marginTop: 10,
  },
  buttonText: {
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  TasksContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    width: "70%",
    marginTop: 10,
    backgroundColor: "#f0f0f0",
    // subtle elevation / shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  // style used for individual task rows (renderItem expects styles.task)
  task: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    width: "70%",
    marginTop: 10,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  DeleteBtn: {
    // fontFamily does not apply to View; keep font styling in DeleteBtnText
    minWidth: 80,
    height: 40,
    paddingHorizontal: 10,
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    borderRadius: 5,
  },
  DeleteBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
    fontFamily: "Arial",
  },
  taskName: {
    fontFamily: "Arial",
    fontSize: 15,
    color: "#333",
    marginRight: 10,
    flexShrink: 1,
  },
  // helper style to show completed tasks
  taskDone: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  // empty state / helper for task list container if needed
  tasksList: {
    width: "100%",
    marginTop: 10,
  },
  noTasksText: {
    color: "#666",
    fontStyle: "italic",
    marginTop: 8,
  },
});
