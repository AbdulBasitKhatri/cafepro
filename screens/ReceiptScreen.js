import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { generateReceipt, formatCurrency } from '../utils/receipt';
import theme from '../utils/theme';

export const ReceiptScreen = ({ navigation, route }) => {
  const { order, receipt } = route.params;
  const [loading, setLoading] = useState(false);

  const total = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = total * 0.05;
  const grandTotal = total + tax;

  const handleShare = async () => {
    try {
      const receipt = generateReceipt(order);
      await Share.share({
        message: receipt,
        title: `Receipt #${order.id}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share receipt');
    }
  };

  const handlePrint = () => {
    Alert.alert('Print', 'Receipt printing feature (integration pending)');
  };

  const handleNewOrder = () => {
    navigation.navigate('NewOrder');
  };

  const date = new Date(order.timestamp);
  const dateStr = date.toLocaleString();

  return (
    <View style={styles.container}>
      <HeaderBar title="Receipt" subtitle={`Order #${order.id}`} />

      <ScrollView style={styles.content}>
        <View style={styles.receiptCard}>
          {/* Header */}
          <View style={styles.receiptHeader}>
            <Text style={styles.receiptTitle}>CAFEPRO</Text>
            <Text style={styles.receiptSubtitle}>Receipt</Text>
          </View>

          {/* Order Info */}
          <View style={styles.section}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Order ID:</Text>
              <Text style={styles.infoValue}>{order.id}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Date & Time:</Text>
              <Text style={styles.infoValue}>{dateStr}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Items */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Items</Text>
            {order.items.map((item, index) => {
              const itemTotal = item.price * item.quantity;
              return (
                <View key={index} style={styles.itemRow}>
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemQuantity}>
                      {item.quantity} x Rs.{item.price.toFixed(2)}
                    </Text>
                  </View>
                  <Text style={styles.itemTotal}>
                    Rs.{itemTotal.toFixed(2)}
                  </Text>
                </View>
              );
            })}
          </View>

          <View style={styles.divider} />

          {/* Summary */}
          <View style={styles.section}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal:</Text>
              <Text style={styles.summaryValue}>Rs.{total.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax (5%):</Text>
              <Text style={styles.summaryValue}>Rs.{tax.toFixed(2)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>TOTAL:</Text>
              <Text style={styles.totalValue}>Rs.{grandTotal.toFixed(2)}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Thank you for your order!</Text>
            <Text style={styles.footerText}>Please visit again soon.</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.button, styles.shareButton]}
          onPress={handleShare}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.printButton]}
          onPress={handlePrint}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Print</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.newOrderButton]}
          onPress={handleNewOrder}
          disabled={loading}
        >
          <Text style={styles.buttonText}>New Order</Text>
        </TouchableOpacity>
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
    padding: 16,
  },
  receiptCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 8,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  receiptTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  receiptSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  section: {
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 11,
    color: '#999',
  },
  itemTotal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B4513',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  footer: {
    alignItems: 'center',
    marginTop: 8,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginVertical: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  shareButton: {
    backgroundColor: '#2196F3',
  },
  printButton: {
    backgroundColor: '#FF9800',
  },
  newOrderButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
