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
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { generateReceipt } from '../utils/receipt';
import theme from '../utils/theme';

export const ReceiptScreen = ({ navigation, route }) => {
  const { order } = route.params;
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
          <Ionicons name="share-social-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.printButton]}
          onPress={handlePrint}
          disabled={loading}
        >
          <Ionicons name="print-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>Print</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.newOrderButton]}
          onPress={handleNewOrder}
          disabled={loading}
        >
          <Ionicons name="add-circle-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>New Order</Text>
        </TouchableOpacity>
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
    padding: theme.spacing.m,
  },
  receiptCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  receiptTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    letterSpacing: 2,
  },
  receiptSubtitle: {
    fontSize: 14,
    color: theme.colors.muted,
    marginTop: theme.spacing.xs,
  },
  section: {
    marginVertical: theme.spacing.s,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  infoLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.m,
    borderStyle: 'dashed',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.m,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 12,
    color: theme.colors.muted,
  },
  itemTotal: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  summaryLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.text,
  },
  totalRow: {
    marginTop: theme.spacing.s,
    paddingTop: theme.spacing.s,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  totalValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.l,
  },
  footerText: {
    fontSize: 13,
    color: theme.colors.muted,
    marginVertical: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: theme.spacing.m,
    gap: theme.spacing.m,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  shareButton: {
    backgroundColor: theme.colors.accent,
  },
  printButton: {
    backgroundColor: theme.colors.warning,
  },
  newOrderButton: {
    backgroundColor: theme.colors.primary,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
