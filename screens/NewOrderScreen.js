import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { getItems, saveOrder } from '../utils/storage';
import theme from '../utils/theme';

export const NewOrderScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const fetchedItems = await getItems();
    setItems(fetchedItems);
  };

  const addToCart = (item) => {
    if (item.quantity <= 0) {
      Alert.alert('Error', 'Item is out of stock');
      return;
    }

    const cartItem = cart.find((c) => c.id === item.id);
    if (cartItem) {
      if (cartItem.cartQuantity < item.quantity) {
        updateCartQuantity(item.id, cartItem.cartQuantity + 1);
      } else {
        Alert.alert('Error', 'Insufficient stock');
      }
    } else {
      setCart([
        ...cart,
        {
          ...item,
          cartQuantity: 1,
        },
      ]);
    }
  };

  const updateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    const item = items.find((i) => i.id === itemId);
    if (quantity > item.quantity) {
      Alert.alert('Error', 'Insufficient stock');
      return;
    }

    setCart(
      cart.map((c) =>
        c.id === itemId ? { ...c, cartQuantity: quantity } : c
      )
    );
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter((c) => c.id !== itemId));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }

    setLoading(true);
    try {
      const order = await saveOrder({
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.cartQuantity,
        })),
      });

      // Show receipt
      navigation.navigate('Receipt', { order });
      setCart([]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save order');
    } finally {
      setLoading(false);
    }
  };

  const CartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemPrice}>
          Rs. {item.price.toFixed(2)}
        </Text>
      </View>
      <View style={styles.cartItemControl}>
        <TouchableOpacity
          onPress={() => updateCartQuantity(item.id, item.cartQuantity - 1)}
          disabled={loading}
        >
          <Text style={styles.controlButton}>−</Text>
        </TouchableOpacity>
        <Text style={styles.cartQuantity}>{item.cartQuantity}</Text>
        <TouchableOpacity
          onPress={() => updateCartQuantity(item.id, item.cartQuantity + 1)}
          disabled={loading}
        >
          <Text style={styles.controlButton}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.cartItemTotal}>
        Rs. {(item.price * item.cartQuantity).toFixed(2)}
      </Text>
      <TouchableOpacity
        onPress={() => removeFromCart(item.id)}
        disabled={loading}
      >
        <Text style={styles.removeButton}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  const MenuItem = ({ item }) => {
    const inCart = cart.find((c) => c.id === item.id);
    return (
      <TouchableOpacity
        style={[
          styles.menuItem,
          item.quantity === 0 && styles.menuItemDisabled,
        ]}
        onPress={() => addToCart(item)}
        disabled={item.quantity === 0 || loading}
      >
        <View style={styles.menuItemContent}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <View style={styles.menuItemBottom}>
            <Text style={styles.menuItemPrice}>Rs. {item.price.toFixed(2)}</Text>
            <Text style={styles.menuItemStock}>
              {item.quantity === 0 ? 'Out of stock' : `Stock: ${item.quantity}`}
            </Text>
          </View>
        </View>
        {inCart && (
          <View style={styles.inCartBadge}>
            <Text style={styles.inCartBadgeText}>{inCart.cartQuantity}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <HeaderBar title="New Order" subtitle={`Items: ${cart.length}`} />

      <View style={styles.content}>
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Menu Items</Text>
          <FlatList
            data={items}
            renderItem={({ item }) => <MenuItem item={item} />}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={styles.menuGrid}
            numColumns={2}
            scrollEnabled={false}
          />
        </View>

        {cart.length > 0 && (
          <View style={styles.cartSection}>
            <Text style={styles.sectionTitle}>Cart</Text>
            <FlatList
              data={cart}
              renderItem={({ item }) => <CartItem item={item} />}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />

            <View style={styles.cartSummary}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalAmount}>
                Rs. {calculateTotal().toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.checkoutButton, loading && styles.buttonDisabled]}
              onPress={handleCheckout}
              disabled={loading}
            >
              <Text style={styles.checkoutButtonText}>
                {loading ? 'Processing...' : 'Checkout'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  menuSection: {
    marginBottom: 20,
  },
  cartSection: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  menuGrid: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  menuItem: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItemDisabled: {
    opacity: 0.5,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  menuItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuItemPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  menuItemStock: {
    fontSize: 10,
    color: '#999',
  },
  inCartBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: theme.colors.primaryDark,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inCartBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  cartItemPrice: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  cartItemControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginHorizontal: 8,
  },
  controlButton: {
    width: 22,
    height: 22,
    borderRadius: 4,
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  cartQuantity: {
    fontWeight: '600',
    color: '#333',
    minWidth: 20,
    textAlign: 'center',
  },
  cartItemTotal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: theme.colors.primary,
    minWidth: 50,
    textAlign: 'right',
  },
  removeButton: {
    fontSize: 14,
    color: '#f44336',
    fontWeight: 'bold',
    padding: 4,
  },
  cartSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 2,
    borderTopColor: '#8B4513',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  checkoutButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
