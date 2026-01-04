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

  // Calculate stats
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <View style={styles.greeting}>
            <Text style={[styles.greetingText, { color: colors.textSecondary }]}>
              {getGreeting()}
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>
              My Tasks
            </Text>
          </View>
          
          {/* Theme Toggle Button */}
          <TouchableOpacity
            style={[
              styles.themeButton,
              { 
                backgroundColor: isDark ? colors.primaryLight : colors.backgroundSecondary,
              }
            ]}
            onPress={toggleTheme}
            activeOpacity={0.8}
          >
            <Text style={styles.themeIcon}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        {tasks.length > 0 && (
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.primaryLight }]}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{pendingCount}</Text>
              <Text style={[styles.statLabel, { color: colors.primary }]}>Pending</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.successLight }]}>
              <Text style={[styles.statNumber, { color: colors.success }]}>{completedCount}</Text>
              <Text style={[styles.statLabel, { color: colors.success }]}>Completed</Text>
            </View>
          </View>
        )}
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
 * Get greeting based on time of day
 */
const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning ☀️';
  if (hour < 17) return 'Good afternoon 🌤️';
  return 'Good evening 🌙';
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
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    flex: 1,
  },
  greetingText: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  themeButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeIcon: {
    fontSize: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
