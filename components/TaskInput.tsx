import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard,
  Animated,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

/**
 * Props for TaskInput component
 */
interface TaskInputProps {
  onAddTask: (text: string) => void;
}

/**
 * TaskInput Component
 * Modern input field with floating label effect and animated button
 */
const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  /**
   * Handle adding a new task with animation
   */
  const handleAddTask = () => {
    const trimmedText = taskText.trim();
    if (trimmedText) {
      // Button press animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      onAddTask(trimmedText);
      setTaskText('');
      Keyboard.dismiss();
    }
  };

  const hasText = taskText.length > 0;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.surface,
            borderColor: isFocused ? colors.primary : colors.border,
            shadowColor: colors.shadow,
          },
          isFocused && styles.inputWrapperFocused,
        ]}
      >
        <View style={styles.inputIcon}>
          <Text style={{ fontSize: 18 }}>✏️</Text>
        </View>
        <TextInput
          style={[
            styles.input,
            { color: colors.text },
          ]}
          placeholder="What needs to be done?"
          placeholderTextColor={colors.textTertiary}
          value={taskText}
          onChangeText={setTaskText}
          onSubmitEditing={handleAddTask}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          returnKeyType="done"
        />
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            style={[
              styles.addButton,
              {
                backgroundColor: hasText ? colors.primary : colors.backgroundSecondary,
              },
            ]}
            onPress={handleAddTask}
            activeOpacity={0.8}
            disabled={!hasText}
          >
            <Text style={[
              styles.addButtonText,
              { color: hasText ? '#FFFFFF' : colors.textTertiary }
            ]}>
              +
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 2,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  inputWrapperFocused: {
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    fontWeight: '500',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 28,
    fontWeight: '400',
    marginTop: -2,
  },
});

export default TaskInput;
