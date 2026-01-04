import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Task } from '../types/Task';
import TaskItem from './TaskItem';

/**
 * Props for TaskList component
 */
interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TaskList Component
 * Displays a scrollable list of tasks
 */
const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggleComplete,
  onDelete,
}) => {
  const { colors } = useTheme();

  /**
   * Render empty state when no tasks exist
   */
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyIcon]}>📝</Text>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        No tasks yet!
      </Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        Add your first task using the input above
      </Text>
    </View>
  );

  /**
   * Render individual task item
   */
  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onToggleComplete={onToggleComplete}
      onDelete={onDelete}
    />
  );

  // Count completed and total tasks for summary
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <View style={styles.container}>
      {/* Task summary */}
      {tasks.length > 0 && (
        <View style={styles.summaryContainer}>
          <Text style={[styles.summaryText, { color: colors.textSecondary }]}>
            {completedCount} of {tasks.length} tasks completed
          </Text>
        </View>
      )}

      {/* Task list */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={tasks.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  summaryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  list: {
    paddingBottom: 20,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default TaskList;
