import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../utils/theme';

export const OrderHistoryItem = ({ order, onViewDetails }) => {
  const date = new Date(order.timestamp);
  const dateStr = date.toLocaleDateString();
  const timeStr = date.toLocaleTimeString();

  const total = order.items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <TouchableOpacity
      style={styles.orderCard}
      onPress={() => onViewDetails(order)}
    >
      <View style={styles.header}>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <Text style={styles.date}>{dateStr} {timeStr}</Text>
      </View>

      <View style={styles.itemsPreview}>
        <Text style={styles.itemCount}>
          Items: {order.items.length}
        </Text>
        <Text style={styles.preview} numberOfLines={1}>
          {order.items.map(i => i.name).join(', ')}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.total}>Total: Rs. {total.toFixed(2)}</Text>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.muted} />
      </View>
    </TouchableOpacity>
  );
};

export const OrderHistoryList = ({ orders, onViewDetails }) => {
  return (
    <FlatList
      data={orders}
      renderItem={({ item }) => (
        <OrderHistoryItem order={item} onViewDetails={onViewDetails} />
      )}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContainer}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={48} color={theme.colors.muted} style={styles.emptyIcon} />
          <Text style={styles.emptyText}>No orders yet</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: theme.spacing.m,
    paddingBottom: theme.spacing.xl,
  },
  orderCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  orderId: {
    fontSize: 15,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  date: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  itemsPreview: {
    marginBottom: theme.spacing.m,
  },
  itemCount: {
    fontSize: 13,
    color: theme.colors.muted,
    marginBottom: 4,
  },
  preview: {
    fontSize: 14,
    color: theme.colors.text,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.m,
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyIcon: {
    marginBottom: theme.spacing.s,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.muted,
  },
});
