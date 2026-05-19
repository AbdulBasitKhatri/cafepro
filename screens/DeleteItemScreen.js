import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { deleteItem } from '../utils/storage';
import theme from '../utils/theme';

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
          <Ionicons name="warning" size={56} color={theme.colors.danger} style={styles.warningIcon} />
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
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.m,
    justifyContent: 'space-between',
  },
  confirmCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.xl,
    alignItems: 'center',
    marginTop: 40,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  warningIcon: {
    marginBottom: theme.spacing.m,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.danger,
    marginBottom: theme.spacing.s,
  },
  message: {
    fontSize: 15,
    color: theme.colors.muted,
    marginBottom: theme.spacing.m,
  },
  itemInfo: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    width: '100%',
    marginVertical: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 6,
  },
  itemDetails: {
    fontSize: 14,
    color: theme.colors.muted,
    marginVertical: 2,
  },
  warning: {
    fontSize: 13,
    color: theme.colors.danger,
    fontStyle: 'italic',
  },
  buttons: {
    gap: theme.spacing.m,
    marginBottom: theme.spacing.l,
  },
  cancelButton: {
    backgroundColor: theme.colors.border,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: theme.colors.danger,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
