import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { updateItem } from '../utils/storage';

export const UpdateStockScreen = ({ navigation, route }) => {
  const { item } = route.params;
  const [quantity, setQuantity] = useState(item.quantity.toString());
  const [loading, setLoading] = useState(false);

  const handleUpdateStock = async () => {
    if (!quantity.trim()) {
      Alert.alert('Error', 'Please enter a quantity');
      return;
    }

    const newQuantity = parseInt(quantity);
    if (isNaN(newQuantity) || newQuantity < 0) {
      Alert.alert('Error', 'Please enter a valid quantity');
      return;
    }

    setLoading(true);
    try {
      await updateItem(item.id, { quantity: newQuantity });
      Alert.alert('Success', `Stock updated to ${newQuantity}`);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const increment = () => {
    setQuantity((parseInt(quantity) + 1).toString());
  };

  const decrement = () => {
    const newQty = parseInt(quantity) - 1;
    if (newQty >= 0) {
      setQuantity(newQty.toString());
    }
  };

  const reset = () => {
    setQuantity(item.quantity.toString());
  };

  return (
    <View style={styles.container}>
      <HeaderBar title="Update Stock" subtitle={`Item: ${item.name}`} />
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Current Stock</Text>
          <Text style={styles.currentStock}>{item.quantity}</Text>

          <Text style={styles.label}>New Stock Quantity</Text>
          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.decrementButton}
              onPress={decrement}
              disabled={loading}
            >
              <Text style={styles.buttonSymbol}>−</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.quantityInput}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
              editable={!loading}
              placeholder="0"
            />

            <TouchableOpacity
              style={styles.incrementButton}
              onPress={increment}
              disabled={loading}
            >
              <Text style={styles.buttonSymbol}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.changeIndicator}>
            <Text style={styles.changeLabel}>Change:</Text>
            <Text style={[
              styles.changeValue,
              parseInt(quantity) > item.quantity && styles.increaseText,
              parseInt(quantity) < item.quantity && styles.decreaseText
            ]}>
              {parseInt(quantity) - item.quantity > 0 ? '+' : ''}{parseInt(quantity) - item.quantity}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={reset}
            disabled={loading}
          >
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.updateButton, loading && styles.buttonDisabled]}
            onPress={handleUpdateStock}
            disabled={loading}
          >
            <Text style={styles.updateButtonText}>
              {loading ? 'Updating...' : 'Update Stock'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
    marginTop: 14,
  },
  currentStock: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 16,
  },
  decrementButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#f44336',
    justifyContent: 'center',
    alignItems: 'center',
  },
  incrementButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonSymbol: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantityInput: {
    width: 100,
    height: 48,
    borderWidth: 2,
    borderColor: '#8B4513',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  changeIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
    padding: 12,
    marginTop: 16,
  },
  changeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  changeValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  increaseText: {
    color: '#4CAF50',
  },
  decreaseText: {
    color: '#f44336',
  },
  actions: {
    gap: 10,
    marginBottom: 10,
  },
  resetButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
});
