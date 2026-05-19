import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { getItems, updateItem } from '../utils/storage';
import theme from '../utils/theme';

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
          <Ionicons name="remove" size={20} color="#fff" />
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
          <Ionicons name="add" size={20} color="#fff" />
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
        <Ionicons name="search" size={20} color={theme.colors.muted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor={theme.colors.muted}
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
            <Ionicons name="alert-circle-outline" size={48} color={theme.colors.muted} style={styles.emptyIcon} />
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
    backgroundColor: theme.colors.background,
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: theme.spacing.m + 12,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    paddingHorizontal: 40,
    paddingVertical: 12,
    fontSize: 15,
    color: theme.colors.text,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  listContainer: {
    padding: theme.spacing.m,
  },
  itemContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.s,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  stockControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.s,
  },
  minusButton: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.s,
    backgroundColor: theme.colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButton: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.s,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stockInput: {
    width: 50,
    height: 36,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.s,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
    backgroundColor: theme.colors.background,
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
