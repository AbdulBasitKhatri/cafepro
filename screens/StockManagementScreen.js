import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  FlatList,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { getItems, updateItem } from '../utils/storage';

export const StockManagementScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [searchText, setSearchText] = useState('');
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

  const handleStockChange = async (item, newStock) => {
    if (newStock < 0) {
      Alert.alert('Error', 'Stock cannot be negative');
      return;
    }
    await updateItem(item.id, { quantity: newStock });
    loadItems();
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const StockItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
      </View>
      
      <View style={styles.stockControl}>
        <TouchableOpacity
          style={styles.minusButton}
          onPress={() => handleStockChange(item, item.quantity - 1)}
        >
          <Text style={styles.buttonSymbol}>−</Text>
        </TouchableOpacity>
        
        <TextInput
          style={styles.stockInput}
          value={item.quantity.toString()}
          keyboardType="number-pad"
          onChangeText={(text) => {
            if (text === '') return;
            handleStockChange(item, parseInt(text) || 0);
          }}
        />
        
        <TouchableOpacity
          style={styles.plusButton}
          onPress={() => handleStockChange(item, item.quantity + 1)}
        >
          <Text style={styles.buttonSymbol}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <HeaderBar 
        title="Stock Management" 
        subtitle={`${filteredItems.length} items`}
      />
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#999"
        />
      </View>

      <FlatList
        data={filteredItems}
        renderItem={({ item }) => <StockItem item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {items.length === 0 ? 'No items added yet' : 'No items found'}
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  listContainer: {
    padding: 10,
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 12,
    color: '#999',
  },
  stockControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  minusButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#f44336',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonSymbol: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stockInput: {
    width: 50,
    height: 36,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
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
