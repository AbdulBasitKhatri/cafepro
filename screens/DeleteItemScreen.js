import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { deleteItem } from '../utils/storage';

export const DeleteItemScreen = ({ navigation, route }) => {
  const { item } = route.params;

  const handleDelete = async () => {
    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to delete "${item.name}"?`,
      [
        {
          text: 'Cancel',
          onPress: () => navigation.goBack(),
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            await deleteItem(item.id);
            Alert.alert('Success', 'Item deleted successfully');
            navigation.navigate('ItemManagement');
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <HeaderBar title="Delete Item" />
      <View style={styles.content}>
        <View style={styles.confirmCard}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <Text style={styles.title}>Delete Item?</Text>
          <Text style={styles.message}>
            You are about to delete the item:
          </Text>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDetails}>
              Price: Rs. {item.price.toFixed(2)}
            </Text>
            <Text style={styles.itemDetails}>
              Stock: {item.quantity}
            </Text>
          </View>
          <Text style={styles.warning}>
            This action cannot be undone.
          </Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Keep Item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Text style={styles.deleteButtonText}>Delete Item</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  confirmCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    marginTop: 40,
  },
  warningIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f44336',
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  itemInfo: {
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
    padding: 12,
    width: '100%',
    marginVertical: 16,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  itemDetails: {
    fontSize: 13,
    color: '#666',
    marginVertical: 2,
  },
  warning: {
    fontSize: 12,
    color: '#f44336',
    fontStyle: 'italic',
  },
  buttons: {
    gap: 12,
    marginBottom: 20,
  },
  cancelButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#f44336',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
