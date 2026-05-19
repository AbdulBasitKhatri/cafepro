import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { updateItem } from '../utils/storage';
import theme from '../utils/theme';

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
              <Ionicons name="remove" size={24} color="#fff" />
            </TouchableOpacity>

            <TextInput
              style={styles.quantityInput}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
              editable={!loading}
              placeholder="0"
              placeholderTextColor={theme.colors.muted}
            />

            <TouchableOpacity
              style={styles.incrementButton}
              onPress={increment}
              disabled={loading}
            >
              <Ionicons name="add" size={24} color="#fff" />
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
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.m,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.l,
    marginTop: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.muted,
    marginBottom: theme.spacing.xs,
    marginTop: theme.spacing.m,
  },
  currentStock: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.l,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.m,
    marginVertical: theme.spacing.m,
  },
  decrementButton: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.m,
    backgroundColor: theme.colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  incrementButton: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.m,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityInput: {
    width: 100,
    height: 56,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.m,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    backgroundColor: theme.colors.background,
  },
  changeIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginTop: theme.spacing.l,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  changeLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.muted,
  },
  changeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  increaseText: {
    color: theme.colors.success,
  },
  decreaseText: {
    color: theme.colors.danger,
  },
  actions: {
    gap: theme.spacing.s,
    marginBottom: theme.spacing.m,
  },
  resetButton: {
    backgroundColor: theme.colors.warning,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: theme.colors.muted,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cancelButtonText: {
    color: theme.colors.muted,
    fontSize: 15,
    fontWeight: '600',
  },
});
