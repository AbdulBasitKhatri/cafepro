import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../utils/theme';

export const ItemCard = ({ item, onEdit, onDelete, onUpdateStock }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.category}>{item.category || 'General'}</Text>
        </View>
        <View style={[styles.stockBadge, item.quantity <= 5 && styles.stockLow]}>
          <Text style={[styles.stockText, item.quantity <= 5 && styles.stockLowText]}>
            {item.quantity} in stock
          </Text>
        </View>
      </View>
      
      <View style={styles.details}>
        <Text style={styles.price}>Rs. {item.price.toFixed(2)}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={onEdit}
        >
          <Ionicons name="pencil" size={16} color={theme.colors.primary} />
          <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.stockButton]}
          onPress={onUpdateStock}
        >
          <Ionicons name="bar-chart" size={16} color={theme.colors.warning} />
          <Text style={[styles.buttonText, { color: theme.colors.warning }]}>Stock</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={onDelete}
        >
          <Ionicons name="trash" size={16} color={theme.colors.danger} />
          <Text style={[styles.buttonText, { color: theme.colors.danger }]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.s,
  },
  titleRow: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  category: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  stockBadge: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  stockLow: {
    backgroundColor: theme.colors.danger + '20',
    borderColor: theme.colors.danger + '40',
  },
  stockText: {
    fontSize: 12,
    color: theme.colors.muted,
    fontWeight: '600',
  },
  stockLowText: {
    color: theme.colors.danger,
  },
  details: {
    marginBottom: theme.spacing.m,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.s,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.m,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: theme.spacing.s,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  editButton: {
    borderColor: theme.colors.primary + '40',
  },
  stockButton: {
    borderColor: theme.colors.warning + '40',
  },
  deleteButton: {
    borderColor: theme.colors.danger + '40',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
