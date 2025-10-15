import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Position } from '../types';

interface PositionSelectorProps {
  selectedPosition?: Position;
  onPositionSelect: (position: Position) => void;
}

const POSITIONS: Position[] = ['UTG', 'UTG+1', 'MP', 'MP+1', 'CO', 'BTN', 'SB', 'BB'];

export const PositionSelector: React.FC<PositionSelectorProps> = ({
  selectedPosition,
  onPositionSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Position</Text>
      <View style={styles.grid}>
        {POSITIONS.map((position) => (
          <TouchableOpacity
            key={position}
            style={[
              styles.positionButton,
              selectedPosition === position && styles.selectedPosition,
            ]}
            onPress={() => onPositionSelect(position)}
          >
            <Text
              style={[
                styles.positionText,
                selectedPosition === position && styles.selectedPositionText,
              ]}
            >
              {position}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  positionButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    minWidth: 70,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPosition: {
    backgroundColor: '#007AFF',
    borderColor: '#0056CC',
  },
  positionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  selectedPositionText: {
    color: 'white',
  },
});