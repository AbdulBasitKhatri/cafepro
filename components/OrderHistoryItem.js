import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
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
        <Text style={styles.preview}>
          {order.items.map(i => i.name).join(', ')}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.total}>Total: Rs. {total.toFixed(2)}</Text>
        <Text style={styles.arrow}>›</Text>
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
          <Text style={styles.emptyText}>No orders yet</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
    paddingBottom: 20,
  },
  orderCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  itemsPreview: {
    marginBottom: 10,
  },
  itemCount: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  preview: {
    fontSize: 13,
    color: '#333',
    maxHeight: 40,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  total: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  arrow: {
    fontSize: 18,
    color: '#999',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
