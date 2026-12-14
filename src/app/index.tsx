import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useState, useEffect } from "react";
import TodoItems from "@/components/TodoItems";

interface Todo {
  id: string,
  title: string,
  completed: boolean,
}

const STORAGE_KEY = "TASKER";

export default function Index() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const savedTodos = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedTodos) {
          setTodoList(JSON.parse(savedTodos));
        }
      } catch (error) {
        Alert.alert("Error", "Failed to load todos");
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  useEffect(() => {
    const saveTodos = async () => {
      try {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
      } catch (error) {
        Alert.alert("Error", "Failed to save todo");
      }

      if (!loading) {
        saveTodos();
      }
    };
  }, [todoList, loading]);

  const addTodo = () => {
    if (task.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: task.trim(),
      completed: false,
    };
    setTodoList([...todoList, newTodo]);
    setTask("");
  };

  const deleteTodo = (id: string) => {
    Alert.alert("Delete Task", "Are you sure you want to delete task", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setTodoList(todoList.filter((item) => item.id !== id)),
      },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const updateTodo = (id: string, newTitle: string) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, title: newTitle } : item,
      ),
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Tasker: Todo App.</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter new task"
          value={task}
          onChangeText={setTask}
          style={styles.input}
          onSubmitEditing={addTodo}
        ></TextInput>
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.btnText}>Add Todo</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={todoList}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <TodoItems
            item={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Tasks to show</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
  },
  addBtn: {
    backgroundColor: "#4CAF50",
    padding: 10,
    marginLeft: 10,
    borderRadius: 5,
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: "#888",
    marginTop: 50,
  },
});
