import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import { PokerHand } from '../types';
import { StorageService } from '../utils/storage';
import { formatHoleCards } from '../utils/cards';

export const HandHistoryScreen: React.FC = () => {
  const [hands, setHands] = useState<PokerHand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHands();
  }, []);

  const loadHands = async () => {
    try {
      const loadedHands = await StorageService.getHands();
      const sortedHands = loadedHands.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setHands(sortedHands);
    } catch (error) {
      Alert.alert('Error', 'Failed to load hands');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHand = async (handId: string) => {
    Alert.alert(
      'Delete Hand',
      'Are you sure you want to delete this hand?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await StorageService.deleteHand(handId);
              await loadHands();
              Alert.alert('Success', 'Hand deleted successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete hand');
            }
          },
        },
      ]
    );
  };

  const handleExportHands = async () => {
    try {
      const exportText = await StorageService.exportHandsAsText();
      await Share.share({
        message: exportText,
        title: 'Poker Hand History Export',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to export hands');
    }
  };

  const renderHandItem = ({ item }: { item: PokerHand }) => (
    <TouchableOpacity 
      style={styles.handItem}
      onLongPress={() => handleDeleteHand(item.id)}
    >
      <View style={styles.handHeader}>
        <Text style={styles.handDate}>
          {item.date.toLocaleDateString()} {item.date.toLocaleTimeString()}
        </Text>
        {item.isDraft && <Text style={styles.draftBadge}>DRAFT</Text>}
      </View>
      
      <View style={styles.handDetails}>
        <View style={styles.handRow}>
          <Text style={styles.label}>Position:</Text>
          <Text style={styles.value}>{item.position}</Text>
        </View>
        
        <View style={styles.handRow}>
          <Text style={styles.label}>Cards:</Text>
          <Text style={styles.value}>{formatHoleCards(item.holeCards)}</Text>
        </View>
        
        <View style={styles.handRow}>
          <Text style={styles.label}>Stack:</Text>
          <Text style={styles.value}>${item.stackStart}</Text>
        </View>
        
        <View style={styles.handRow}>
          <Text style={styles.label}>Pot:</Text>
          <Text style={styles.value}>${item.potSize}</Text>
        </View>
        
        {item.result && (
          <View style={styles.handRow}>
            <Text style={styles.label}>Result:</Text>
            <Text style={[
              styles.value,
              item.result === 'win' ? styles.winText : 
              item.result === 'loss' ? styles.lossText : styles.chopText
            ]}>
              {item.result.toUpperCase()}
              {item.winAmount && ` (+$${item.winAmount})`}
            </Text>
          </View>
        )}
        
        {item.actions.length > 0 && (
          <View style={styles.actionsContainer}>
            <Text style={styles.label}>Actions:</Text>
            <Text style={styles.actions}>
              {item.actions.map(action => 
                `${action.street}: ${action.type}${action.amount ? ` $${action.amount}` : ''}`
              ).join(' | ')}
            </Text>
          </View>
        )}
        
        {item.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.label}>Notes:</Text>
            <Text style={styles.notes}>{item.notes}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading hands...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hand History</Text>
        <TouchableOpacity style={styles.exportButton} onPress={handleExportHands}>
          <Text style={styles.exportButtonText}>Export</Text>
        </TouchableOpacity>
      </View>
      
      {hands.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hands recorded yet</Text>
        </View>
      ) : (
        <>
          <Text style={styles.statsText}>
            Total Hands: {hands.length} | 
            Completed: {hands.filter(h => !h.isDraft).length} | 
            Drafts: {hands.filter(h => h.isDraft).length}
          </Text>
          <FlatList
            data={hands}
            renderItem={renderHandItem}
            keyExtractor={(item) => item.id}
            style={styles.list}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  exportButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  exportButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  statsText: {
    padding: 16,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  list: {
    flex: 1,
  },
  handItem: {
    backgroundColor: '#f8f9fa',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  handHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  handDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  draftBadge: {
    backgroundColor: '#ffc107',
    color: '#000',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
  },
  handDetails: {
    gap: 8,
  },
  handRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  winText: {
    color: '#28a745',
  },
  lossText: {
    color: '#dc3545',
  },
  chopText: {
    color: '#6c757d',
  },
  actionsContainer: {
    marginTop: 8,
  },
  actions: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  notesContainer: {
    marginTop: 8,
  },
  notes: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 4,
  },
});