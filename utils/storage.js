import AsyncStorage from '@react-native-async-storage/async-storage';

const ITEMS_KEY = 'cafe_items';
const ORDERS_KEY = 'cafe_orders';

export const getItems = async () => {
  try {
    const items = await AsyncStorage.getItem(ITEMS_KEY);
    return items ? JSON.parse(items) : [];
  } catch (error) {
    console.error('Error fetching items:', error);
    return [];
  }
};

export const saveItems = async (items) => {
  try {
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving items:', error);
  }
};

export const addItem = async (item) => {
  try {
    const items = await getItems();
    const newItem = {
      id: Date.now().toString(),
      ...item,
    };
    items.push(newItem);
    await saveItems(items);
    return newItem;
  } catch (error) {
    console.error('Error adding item:', error);
  }
};

export const updateItem = async (id, updatedItem) => {
  try {
    const items = await getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem };
      await saveItems(items);
    }
  } catch (error) {
    console.error('Error updating item:', error);
  }
};

export const deleteItem = async (id) => {
  try {
    const items = await getItems();
    const filteredItems = items.filter((item) => item.id !== id);
    await saveItems(filteredItems);
  } catch (error) {
    console.error('Error deleting item:', error);
  }
};

export const getOrders = async () => {
  try {
    const orders = await AsyncStorage.getItem(ORDERS_KEY);
    return orders ? JSON.parse(orders) : [];
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

export const saveOrder = async (order) => {
  try {
    const orders = await getOrders();
    const newOrder = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...order,
    };
    orders.push(newOrder);
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    return newOrder;
  } catch (error) {
    console.error('Error saving order:', error);
  }
};
