import AsyncStorage from '@react-native-async-storage/async-storage';
import { PokerHand, Session } from '../types';

const HANDS_KEY = '@poker_hands';
const SESSIONS_KEY = '@poker_sessions';

export const StorageService = {
  async saveHand(hand: PokerHand): Promise<void> {
    try {
      const existingHands = await this.getHands();
      const updatedHands = [...existingHands.filter(h => h.id !== hand.id), hand];
      await AsyncStorage.setItem(HANDS_KEY, JSON.stringify(updatedHands));
    } catch (error) {
      console.error('Error saving hand:', error);
      throw error;
    }
  },

  async getHands(): Promise<PokerHand[]> {
    try {
      const handsJson = await AsyncStorage.getItem(HANDS_KEY);
      if (!handsJson) return [];
      
      const hands = JSON.parse(handsJson);
      return hands.map((hand: any) => ({
        ...hand,
        date: new Date(hand.date),
      }));
    } catch (error) {
      console.error('Error loading hands:', error);
      return [];
    }
  },

  async deleteHand(handId: string): Promise<void> {
    try {
      const hands = await this.getHands();
      const filteredHands = hands.filter(h => h.id !== handId);
      await AsyncStorage.setItem(HANDS_KEY, JSON.stringify(filteredHands));
    } catch (error) {
      console.error('Error deleting hand:', error);
      throw error;
    }
  },

  async saveSession(session: Session): Promise<void> {
    try {
      const existingSessions = await this.getSessions();
      const updatedSessions = [...existingSessions.filter(s => s.id !== session.id), session];
      await AsyncStorage.setItem(SESSIONS_KEY, JSON.stringify(updatedSessions));
    } catch (error) {
      console.error('Error saving session:', error);
      throw error;
    }
  },

  async getSessions(): Promise<Session[]> {
    try {
      const sessionsJson = await AsyncStorage.getItem(SESSIONS_KEY);
      if (!sessionsJson) return [];
      
      const sessions = JSON.parse(sessionsJson);
      return sessions.map((session: any) => ({
        ...session,
        date: new Date(session.date),
        startTime: new Date(session.startTime),
        endTime: session.endTime ? new Date(session.endTime) : undefined,
      }));
    } catch (error) {
      console.error('Error loading sessions:', error);
      return [];
    }
  },

  async exportHandsAsText(): Promise<string> {
    try {
      const hands = await this.getHands();
      const sessions = await this.getSessions();
      
      let output = 'POKER HAND HISTORY EXPORT\n';
      output += '========================\n\n';
      
      const sortedHands = hands.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      for (const hand of sortedHands) {
        output += `Hand #${hand.id}\n`;
        output += `Date: ${hand.date.toLocaleDateString()} ${hand.date.toLocaleTimeString()}\n`;
        output += `Position: ${hand.position}\n`;
        output += `Hole Cards: ${hand.holeCards.map(c => `${c.rank}${c.suit}`).join('')}\n`;
        output += `Starting Stack: $${hand.stackStart}\n`;
        
        if (hand.actions.length > 0) {
          output += 'Actions:\n';
          for (const action of hand.actions) {
            output += `  ${action.street}: ${action.type}`;
            if (action.amount) output += ` $${action.amount}`;
            output += '\n';
          }
        }
        
        if (hand.board && hand.board.length > 0) {
          output += `Board: ${hand.board.map(c => `${c.rank}${c.suit}`).join(' ')}\n`;
        }
        
        output += `Pot Size: $${hand.potSize}\n`;
        
        if (hand.result) {
          output += `Result: ${hand.result}`;
          if (hand.winAmount) output += ` (+$${hand.winAmount})`;
          output += '\n';
        }
        
        if (hand.stackEnd) {
          output += `Ending Stack: $${hand.stackEnd}\n`;
        }
        
        if (hand.notes) {
          output += `Notes: ${hand.notes}\n`;
        }
        
        output += '\n---\n\n';
      }
      
      return output;
    } catch (error) {
      console.error('Error exporting hands:', error);
      throw error;
    }
  },
};