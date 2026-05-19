import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { HeaderBar, FloatingButton } from '../components/HeaderBar';
import { ItemCard } from '../components/ItemCard';
import { getItems } from '../utils/storage';

export const ItemManagementScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadItems();
    });
    return unsubscribe;
  }, [navigation]);

  const loadItems = async () => {
    const fetchedItems = await getItems();
    setItems(fetchedItems);
    setRefreshing(false);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadItems();
  };

  return (
    <View style={styles.container}>
      <HeaderBar 
        title="Item Management" 
        subtitle={`Total items: ${items.length}`}
      />
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onEdit={() => navigation.navigate('EditItem', { item })}
            onDelete={() => navigation.navigate('DeleteItem', { item })}
            onUpdateStock={() => navigation.navigate('UpdateStock', { item })}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items added yet</Text>
            <Text style={styles.emptySubtext}>Tap + to add your first item</Text>
          </View>
        }
      />
      <FloatingButton onPress={() => navigation.navigate('AddItem')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 10,
    paddingBottom: 80,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
});
