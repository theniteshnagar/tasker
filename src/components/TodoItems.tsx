import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";

interface Todo {
  id: string,
  title: string,
  completed: boolean,
}

interface TodoItemProps {
  item: Todo;
  onToggle: (id: string) => void,
  onDelete: (id: string) => void,
  onUpdate: (id: string, newTitle: string) => void,
}

const TodoItems = ({item, onToggle, onDelete, onUpdate}:TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.title);

  const handleSave = () => {
    if (editText.trim() !== "") {
      onUpdate(item.id, editText);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(item.title);
    setIsEditing(false);
  };

  return (
    <View style={styles.todoItem}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onToggle(item.id)}
      >
        <MaterialIcons
          name={item.completed ? "check-box" : "check-box-outline-blank"}
          size={24}
          color={item.completed ? "#4CAF50" : "#ccc"}
        />
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={[styles.input, item.completed && styles.completedInput]}
          value={editText}
          onChangeText={setEditText}
          onSubmitEditing={handleSave}
          autoFocus
        />
      ) : (
        <TouchableOpacity
          style={styles.textContainer}
          onPress={() => !item.completed && setIsEditing(true)}
        >
          <Text
            style={[styles.todoText, item.completed && styles.completedText]}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      )}

      {isEditing ? (
        <View style={styles.editButtons}>
          <TouchableOpacity onPress={handleSave}>
            <MaterialIcons name="check" size={24} color="#4CAF50" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleCancel}>
            <MaterialIcons name="close" size={24} color="#F44336" />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <MaterialIcons name="delete" size={24} color="#F44336" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TodoItems;

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  checkbox: {
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
    color: "#333",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  input: {
    flex: 1,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginRight: 10,
  },
  completedInput: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  editButtons: {
    flexDirection: "row",
    gap: 10,
  },
});
