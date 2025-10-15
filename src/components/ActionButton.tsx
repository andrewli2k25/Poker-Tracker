import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ActionType } from '../types';

interface ActionButtonProps {
  action: ActionType;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

const ACTION_COLORS = {
  fold: '#FF3B30',
  check: '#34C759',
  call: '#007AFF',
  bet: '#FF9500',
  raise: '#FF9500',
  'all-in': '#FF3B30',
};

export const ActionButton: React.FC<ActionButtonProps> = ({
  action,
  onPress,
  disabled = false,
  variant = 'primary',
}) => {
  const getButtonStyle = () => {
    if (disabled) return styles.disabledButton;
    
    return [
      styles.button,
      { backgroundColor: ACTION_COLORS[action] },
    ];
  };

  const getTextStyle = () => {
    if (disabled) return styles.disabledText;
    return styles.buttonText;
  };

  const formatActionText = (action: ActionType): string => {
    switch (action) {
      case 'all-in':
        return 'All-In';
      default:
        return action.charAt(0).toUpperCase() + action.slice(1);
    }
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={getTextStyle()}>
        {formatActionText(action)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    marginVertical: 4,
  },
  disabledButton: {
    backgroundColor: '#d0d0d0',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    marginVertical: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledText: {
    color: '#888',
    fontSize: 18,
    fontWeight: 'bold',
  },
});