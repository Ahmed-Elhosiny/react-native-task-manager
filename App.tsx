import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Task } from './types/Task';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

/**
 * Main App Content Component
 * Contains the core task management logic and UI
 */
const AppContent: React.FC = () => {
  // State for managing tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  const { isDark, toggleTheme, colors } = useTheme();

  /**
   * Add a new task to the list
   * @param text - The task description
   */
  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  /**
   * Toggle the completion status of a task
   * @param id - The task ID to toggle
   */
  const toggleTaskComplete = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  /**
   * Delete a task from the list
   * @param id - The task ID to delete
   */
  const deleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Task Manager</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Organize your day efficiently
          </Text>
        </View>
        
        {/* Theme Toggle Button */}
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={toggleTheme}
          activeOpacity={0.7}
        >
          <Text style={styles.themeIcon}>{isDark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      {/* Task Input */}
      <TaskInput onAddTask={addTask} />

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onToggleComplete={toggleTaskComplete}
        onDelete={deleteTask}
      />
    </SafeAreaView>
  );
};

/**
 * Root App Component
 * Wraps the app with ThemeProvider for global theme access
 */
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  themeIcon: {
    fontSize: 22,
  },
});
