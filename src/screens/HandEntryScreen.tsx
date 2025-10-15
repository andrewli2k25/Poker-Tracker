import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { CardSelector } from '../components/CardSelector';
import { PositionSelector } from '../components/PositionSelector';
import { ActionButton } from '../components/ActionButton';
import { PokerHand, Card, Position, Action, ActionType, Street } from '../types';
import { StorageService } from '../utils/storage';

export const HandEntryScreen: React.FC = () => {
  const [holeCards, setHoleCards] = useState<Card[]>([]);
  const [position, setPosition] = useState<Position>();
  const [stackStart, setStackStart] = useState<string>('');
  const [potSize, setPotSize] = useState<string>('');
  const [actions, setActions] = useState<Action[]>([]);
  const [currentStreet, setCurrentStreet] = useState<Street>('preflop');
  const [betAmount, setBetAmount] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const handleCardSelect = (card: Card) => {
    const isAlreadySelected = holeCards.some(c => c.rank === card.rank && c.suit === card.suit);
    
    if (isAlreadySelected) {
      setHoleCards(holeCards.filter(c => !(c.rank === card.rank && c.suit === card.suit)));
    } else if (holeCards.length < 2) {
      setHoleCards([...holeCards, card]);
    }
  };

  const handleAction = (actionType: ActionType) => {
    if (!position) {
      Alert.alert('Error', 'Please select your position first');
      return;
    }

    if ((actionType === 'bet' || actionType === 'raise') && !betAmount) {
      Alert.alert('Error', 'Please enter bet amount');
      return;
    }

    const newAction: Action = {
      type: actionType,
      amount: (actionType === 'bet' || actionType === 'raise') ? parseFloat(betAmount) : undefined,
      position,
      street: currentStreet,
    };

    setActions([...actions, newAction]);
    setBetAmount('');
  };

  const handleSaveDraft = async () => {
    if (holeCards.length !== 2 || !position) {
      Alert.alert('Error', 'Please select hole cards and position');
      return;
    }

    const hand: PokerHand = {
      id: Date.now().toString(),
      date: new Date(),
      position,
      holeCards: holeCards as [Card, Card],
      stackStart: parseFloat(stackStart) || 0,
      actions,
      potSize: parseFloat(potSize) || 0,
      notes: notes || undefined,
      isDraft: true,
    };

    try {
      await StorageService.saveHand(hand);
      Alert.alert('Success', 'Hand saved as draft');
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Failed to save hand');
    }
  };

  const handleSaveHand = async () => {
    if (holeCards.length !== 2 || !position || !stackStart || !potSize) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const hand: PokerHand = {
      id: Date.now().toString(),
      date: new Date(),
      position,
      holeCards: holeCards as [Card, Card],
      stackStart: parseFloat(stackStart),
      actions,
      potSize: parseFloat(potSize),
      notes: notes || undefined,
      isDraft: false,
    };

    try {
      await StorageService.saveHand(hand);
      Alert.alert('Success', 'Hand saved successfully');
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Failed to save hand');
    }
  };

  const resetForm = () => {
    setHoleCards([]);
    setPosition(undefined);
    setStackStart('');
    setPotSize('');
    setActions([]);
    setCurrentStreet('preflop');
    setBetAmount('');
    setNotes('');
  };

  const streetButtons: Street[] = ['preflop', 'flop', 'turn', 'river'];
  const actionTypes: ActionType[] = ['fold', 'check', 'call', 'bet', 'raise', 'all-in'];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>New Hand</Text>
      
      <CardSelector
        selectedCards={holeCards}
        onCardSelect={handleCardSelect}
        maxCards={2}
      />
      
      <PositionSelector
        selectedPosition={position}
        onPositionSelect={setPosition}
      />
      
      <View style={styles.inputSection}>
        <Text style={styles.sectionTitle}>Stack & Pot Info</Text>
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Starting Stack</Text>
            <TextInput
              style={styles.input}
              value={stackStart}
              onChangeText={setStackStart}
              placeholder="Enter amount"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Pot Size</Text>
            <TextInput
              style={styles.input}
              value={potSize}
              onChangeText={setPotSize}
              placeholder="Enter amount"
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>

      <View style={styles.streetSection}>
        <Text style={styles.sectionTitle}>Street</Text>
        <View style={styles.streetButtons}>
          {streetButtons.map(street => (
            <TouchableOpacity
              key={street}
              style={[
                styles.streetButton,
                currentStreet === street && styles.selectedStreet,
              ]}
              onPress={() => setCurrentStreet(street)}
            >
              <Text style={[
                styles.streetText,
                currentStreet === street && styles.selectedStreetText,
              ]}>
                {street.charAt(0).toUpperCase() + street.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.actionSection}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <View style={styles.betAmountRow}>
          <TextInput
            style={styles.betInput}
            value={betAmount}
            onChangeText={setBetAmount}
            placeholder="Bet amount"
            keyboardType="numeric"
          />
        </View>
        <View style={styles.actionButtons}>
          {actionTypes.map(action => (
            <ActionButton
              key={action}
              action={action}
              onPress={() => handleAction(action)}
            />
          ))}
        </View>
      </View>

      {actions.length > 0 && (
        <View style={styles.actionsHistory}>
          <Text style={styles.sectionTitle}>Action History</Text>
          {actions.map((action, index) => (
            <Text key={index} style={styles.actionItem}>
              {action.street}: {action.type}
              {action.amount && ` $${action.amount}`}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.notesSection}>
        <Text style={styles.sectionTitle}>Notes (Optional)</Text>
        <TextInput
          style={styles.notesInput}
          value={notes}
          onChangeText={setNotes}
          placeholder="Add notes about the hand..."
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.saveButtons}>
        <TouchableOpacity style={styles.draftButton} onPress={handleSaveDraft}>
          <Text style={styles.draftButtonText}>Save Draft</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveHand}>
          <Text style={styles.saveButtonText}>Save Hand</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  inputSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroup: {
    flex: 1,
    marginHorizontal: 4,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  streetSection: {
    padding: 16,
  },
  streetButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  streetButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  selectedStreet: {
    backgroundColor: '#007AFF',
  },
  streetText: {
    fontSize: 14,
    fontWeight: '500',
  },
  selectedStreetText: {
    color: 'white',
  },
  actionSection: {
    padding: 16,
  },
  betAmountRow: {
    marginBottom: 12,
  },
  betInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  actionsHistory: {
    padding: 16,
    backgroundColor: '#f8f8f8',
  },
  actionItem: {
    fontSize: 14,
    marginVertical: 2,
  },
  notesSection: {
    padding: 16,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 80,
    textAlignVertical: 'top',
  },
  saveButtons: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-around',
  },
  draftButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    flex: 0.45,
  },
  draftButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    flex: 0.45,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});