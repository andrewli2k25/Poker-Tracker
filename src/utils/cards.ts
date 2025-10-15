import { Card } from '../types';

export const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'] as const;
export const SUITS = ['h', 'd', 'c', 's'] as const;

export const SUIT_SYMBOLS = {
  h: '♥️',
  d: '♦️',
  c: '♣️',
  s: '♠️',
};

export const SUIT_COLORS = {
  h: '#ff0000',
  d: '#ff0000',
  c: '#000000',
  s: '#000000',
};

export function formatCard(card: Card): string {
  return `${card.rank}${SUIT_SYMBOLS[card.suit]}`;
}

export function formatHoleCards(cards: [Card, Card]): string {
  return `${formatCard(cards[0])}${formatCard(cards[1])}`;
}

export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ rank, suit });
    }
  }
  return deck;
}