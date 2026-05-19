import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { OrderHistoryList } from '../components/OrderHistoryItem';
import { getOrders } from '../utils/storage';
import { generateReceipt } from '../utils/receipt';
import theme from '../utils/theme';

export const OrderHistoryScreen = ({ navigation }) => {
  const [orders, setOrders] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadOrders();
    });
    return unsubscribe;
  }, [navigation]);

  const loadOrders = async () => {
    const fetchedOrders = await getOrders();
    // Sort by timestamp descending (newest first)
    const sorted = fetchedOrders.sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );
    setOrders(sorted);
    setRefreshing(false);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const handleViewDetails = (order) => {
    const receipt = generateReceipt(order);
    navigation.navigate('Receipt', { order, receipt });
  };

  return (
    <View style={styles.container}>
      <HeaderBar 
        title="Orders History" 
        subtitle={`Total orders: ${orders.length}`}
      />
      <OrderHistoryList 
        orders={orders}
        onViewDetails={handleViewDetails}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
