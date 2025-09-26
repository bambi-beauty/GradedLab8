import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text, FlatList, Alert } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');

  const addTask = () => {
    if (taskText.trim() === '') {
      Alert.alert('Error', 'Please enter a task');
      return;
    }
    
    const newTask = {
      id: Math.random().toString(),
      text: taskText,
      done: false
    };
    
    setTasks([...tasks, newTask]);
    setTaskText('');
  };
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  const renderTask = ({ item }) => (
    <View style={styles.task}>
      <TouchableOpacity 
        style={styles.taskContent}
        onPress={() => toggleTask(item.id)}
      >
        <Text style={[
          styles.taskText, 
          item.done && styles.doneText
        ]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.buttons}>
        <TouchableOpacity 
          style={styles.completeBtn}
          onPress={() => toggleTask(item.id)}
        >
          <Text style={styles.btnText}>
            {item.done ? '✓' : '○'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.deleteBtn}
          onPress={() => deleteTask(item.id)}
        >
          <Text style={styles.btnText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Task List</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="What do you need to do?"
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.list}
      />
      
      {tasks.length === 0 && (
        <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#4a4a4a',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 25, 
    backgroundColor: '#fdfdfd',
    fontSize: 16,
  },
  addBtn: {
    backgroundColor: '#f67b8fff', 
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginLeft: 10,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  addBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  list: {
    flex: 1,
  },
  task: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    padding: 15,
    borderRadius: 12, 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000000ff',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  taskContent: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: '#282626ff',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#b0b0b0',
  },
  buttons: {
    flexDirection: 'row',
  },
  completeBtn: {
    backgroundColor: '#87cd87ff', 
    padding: 8,
    borderRadius: 25,
    marginRight: 8,
  },
  deleteBtn: {
    backgroundColor: '#eb7c7cff', 
    padding: 8,
    borderRadius: 25,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#888',
    fontStyle: 'italic',
    fontSize: 16,
  },
});
