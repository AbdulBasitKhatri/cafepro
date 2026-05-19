import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
          style={styles.controlButtonWrapper}
          onPress={() => updateCartQuantity(item.id, item.cartQuantity - 1)}
          disabled={loading}
        >
          <Ionicons name="remove" size={16} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.cartQuantity}>{item.cartQuantity}</Text>
        <TouchableOpacity
          style={styles.controlButtonWrapper}
          onPress={() => updateCartQuantity(item.id, item.cartQuantity + 1)}
          disabled={loading}
        >
          <Ionicons name="add" size={16} color={theme.colors.text} />
        </TouchableOpacity>
      </View>
      <Text style={styles.cartItemTotal}>
        Rs. {(item.price * item.cartQuantity).toFixed(2)}
      </Text>
      <TouchableOpacity
        onPress={() => removeFromCart(item.id)}
        disabled={loading}
        style={styles.removeButtonWrapper}
      >
        <Ionicons name="close" size={20} color={theme.colors.danger} />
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
          inCart && styles.menuItemActive,
        ]}
        onPress={() => addToCart(item)}
        disabled={item.quantity === 0 || loading}
      >
        <View style={styles.menuItemContent}>
          <Text style={styles.menuItemName} numberOfLines={1}>{item.name}</Text>
          <View style={styles.menuItemBottom}>
            <Text style={styles.menuItemPrice}>Rs. {item.price.toFixed(2)}</Text>
            <Text style={[styles.menuItemStock, item.quantity === 0 && { color: theme.colors.danger }]}>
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
      <HeaderBar title="New Order" subtitle={`Items in cart: ${cart.length}`} />

      <View style={styles.content}>
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Menu Items</Text>
          <FlatList
            data={items}
            renderItem={({ item }) => <MenuItem item={item} />}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={styles.menuGrid}
            numColumns={2}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {cart.length > 0 && (
          <View style={styles.cartSection}>
            <Text style={styles.sectionTitle}>Cart Summary</Text>
            <View style={styles.cartListContainer}>
              <FlatList
                data={cart}
                renderItem={({ item }) => <CartItem item={item} />}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={true}
              />
            </View>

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
              <Ionicons name="arrow-forward" size={20} color="#fff" />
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
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.m,
  },
  menuSection: {
    flex: 1,
  },
  cartSection: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    marginTop: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
    maxHeight: '50%',
  },
  cartListContainer: {
    flexShrink: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  menuGrid: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  menuItem: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  menuItemActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary + '10',
  },
  menuItemDisabled: {
    opacity: 0.5,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  menuItemBottom: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 2,
  },
  menuItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  menuItemStock: {
    fontSize: 11,
    color: theme.colors.muted,
  },
  inCartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: theme.colors.primaryDark,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.card,
  },
  inCartBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  cartItemPrice: {
    fontSize: 12,
    color: theme.colors.muted,
    marginTop: 2,
  },
  cartItemControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: theme.spacing.s,
  },
  controlButtonWrapper: {
    width: 28,
    height: 28,
    borderRadius: theme.borderRadius.s,
    backgroundColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartQuantity: {
    fontWeight: '600',
    color: theme.colors.text,
    minWidth: 24,
    textAlign: 'center',
  },
  cartItemTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.primary,
    minWidth: 60,
    textAlign: 'right',
  },
  removeButtonWrapper: {
    padding: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
  cartSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.m,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    marginTop: theme.spacing.m,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  checkoutButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.s,
    marginTop: theme.spacing.s,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.muted,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
