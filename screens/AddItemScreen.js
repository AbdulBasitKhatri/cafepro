import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { addItem, updateItem } from '../utils/storage';
import theme from '../utils/theme';

export const AddItemScreen = ({ navigation, route }) => {
  const isEditing = route.params?.item;
  const editItem = route.params?.item;

  const [name, setName] = useState(editItem?.name || '');
  const [price, setPrice] = useState(editItem?.price?.toString() || '');
  const [quantity, setQuantity] = useState(editItem?.quantity?.toString() || '0');
  const [category, setCategory] = useState(editItem?.category || 'Beverages');
  const [loading, setLoading] = useState(false);

  const categories = ['Beverages', 'Snacks', 'Meals', 'Desserts', 'Other'];

  const handleSave = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await updateItem(editItem.id, {
          name,
          price: parseFloat(price),
          quantity: parseInt(quantity),
          category,
        });
        Alert.alert('Success', 'Item updated successfully');
      } else {
        await addItem({
          name,
          price: parseFloat(price),
          quantity: parseInt(quantity) || 0,
          category,
        });
        Alert.alert('Success', 'Item added successfully');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <HeaderBar title={isEditing ? 'Edit Item' : 'Add New Item'} />
      <ScrollView style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Item Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter item name"
            placeholderTextColor={theme.colors.muted}
            value={name}
            onChangeText={setName}
            editable={!loading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Price (Rs.) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter price"
            placeholderTextColor={theme.colors.muted}
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
            editable={!loading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Initial Stock</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter stock quantity"
            placeholderTextColor={theme.colors.muted}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
            editable={!loading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  category === cat && styles.categoryButtonActive,
                ]}
                onPress={() => setCategory(cat)}
                disabled={loading}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === cat && styles.categoryButtonTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Saving...' : isEditing ? 'Update Item' : 'Add Item'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={loading}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  form: {
    flex: 1,
    padding: theme.spacing.m,
  },
  inputGroup: {
    marginBottom: theme.spacing.l,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.s,
  },
  input: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.m,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.m,
    fontSize: 15,
    color: theme.colors.text,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.s,
  },
  categoryButton: {
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.m,
    backgroundColor: theme.colors.card,
  },
  categoryButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryButtonText: {
    fontSize: 13,
    color: theme.colors.text,
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    marginTop: theme.spacing.m,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.muted,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    marginTop: theme.spacing.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.xl,
  },
  cancelButtonText: {
    color: theme.colors.muted,
    fontSize: 15,
    fontWeight: '500',
  },
});
