import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '../types';
import { RANKS, SUITS, SUIT_SYMBOLS, SUIT_COLORS } from '../utils/cards';

interface CardSelectorProps {
  selectedCards: Card[];
  onCardSelect: (card: Card) => void;
  maxCards?: number;
}

export const CardSelector: React.FC<CardSelectorProps> = ({
  selectedCards,
  onCardSelect,
  maxCards = 2,
}) => {
  const isCardSelected = (card: Card) => {
    return selectedCards.some(c => c.rank === card.rank && c.suit === card.suit);
  };

  const isSelectionComplete = selectedCards.length >= maxCards;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Cards</Text>
      
      <View style={styles.grid}>
        {SUITS.map(suit => (
          <View key={suit} style={styles.suitRow}>
            <Text style={[styles.suitLabel, { color: SUIT_COLORS[suit] }]}>
              {SUIT_SYMBOLS[suit]}
            </Text>
            {RANKS.map(rank => {
              const card: Card = { rank, suit };
              const selected = isCardSelected(card);
              const disabled = !selected && isSelectionComplete;
              
              return (
                <TouchableOpacity
                  key={`${rank}${suit}`}
                  style={[
                    styles.cardButton,
                    selected && styles.selectedCard,
                    disabled && styles.disabledCard,
                  ]}
                  onPress={() => onCardSelect(card)}
                  disabled={disabled}
                >
                  <Text style={[
                    styles.cardText,
                    { color: SUIT_COLORS[suit] },
                    selected && styles.selectedCardText,
                  ]}>
                    {rank}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
      
      <View style={styles.selectedCardsContainer}>
        <Text style={styles.selectedTitle}>Selected:</Text>
        <View style={styles.selectedCards}>
          {selectedCards.map((card, index) => (
            <Text key={index} style={[styles.selectedCard, { color: SUIT_COLORS[card.suit] }]}>
              {card.rank}{SUIT_SYMBOLS[card.suit]}
            </Text>
          ))}
        </View>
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
    marginBottom: 20,
  },
  suitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  suitLabel: {
    fontSize: 20,
    width: 30,
    textAlign: 'center',
  },
  cardButton: {
    backgroundColor: '#f0f0f0',
    padding: 8,
    margin: 2,
    borderRadius: 6,
    minWidth: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    backgroundColor: '#007AFF',
    borderColor: '#0056CC',
  },
  disabledCard: {
    backgroundColor: '#d0d0d0',
    opacity: 0.5,
  },
  cardText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  selectedCardText: {
    color: 'white',
  },
  selectedCardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 10,
  },
  selectedCards: {
    flexDirection: 'row',
  },
  selectedCard: {
    fontSize: 18,
    marginHorizontal: 4,
    fontWeight: 'bold',
  },
});