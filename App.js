import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { CheckBox, Input, Button } from '@rneui/themed';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish React Native: Expo Todo List Assignment', completed: false },
    { key: '2', description: 'Wash dishes', completed: true },
  ]);

  const [newTask, setNewTask] = useState('');

  const toggleComplete = (key) => {
    setTasks(prev =>
      prev.map(task =>
        task.key === key
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const addTask = () => {
    setTasks([
      ...tasks,
      {
        key: Date.now().toString(),
        description: newTask,
        completed: false
      }
    ]);
  };

  const renderItem = ({ item }) => {
    return (
      <Pressable onPress={() => toggleComplete(item.key)}>
        <View style={styles.taskRow}>
          <CheckBox
            checked={item.completed}
            onPress={() => toggleComplete(item.key)}
            checkedIcon="check-square"
            uncheckedIcon="square-o"
            containerStyle={styles.checkbox}
          />

          <Text
            style={[
              styles.taskText,
              item.completed && styles.completedText
            ]}
          >
            {item.description}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>StudyRat</Text>

      <Input
        placeholder="Enter task"
        value={newTask}
        onChangeText={setNewTask}
        containerStyle={styles.input}
      />

      <Button
      title="Add" 
      onPress={addTask} 
      buttonStyle={{ backgroundColor: '#5b3a68' }}
      containerStyle={styles.button}/>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#e9b0ff'
  },

  input: {
    width: '100%',
  },

  button: {
    width: '150px',
    marginBottom: 20,
  },

  list: {
    width: '100%',
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  checkbox: {
    padding: 0,
    margin: 0,
  },

  taskText: {
    fontSize: 18,
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },

  heading: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 20,
  color: '#2e0854',
  },
}); 