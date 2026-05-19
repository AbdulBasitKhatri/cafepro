import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import theme from '../utils/theme';

export const HomeScreen = ({ navigation }) => {
  const menuItems = [
    {
      id: 1,
      title: 'New Order',
      subtitle: 'Create a new order',
      screen: 'NewOrder',
      icon: 'cart-outline',
      color: theme.colors.primary,
    },
    {
      id: 2,
      title: 'Orders History',
      subtitle: 'View past orders',
      screen: 'OrderHistory',
      icon: 'receipt-outline',
      color: theme.colors.accent,
    },
    {
      id: 3,
      title: 'Item Management',
      subtitle: 'Add, edit, delete items',
      screen: 'ItemManagement',
      icon: 'cube-outline',
      color: theme.colors.warning,
    },
    {
      id: 4,
      title: 'Stock Management',
      subtitle: 'Update stock levels',
      screen: 'StockManagement',
      icon: 'bar-chart-outline',
      color: theme.colors.success,
    },
  ];

  const MenuItem = ({ item }) => (
    <TouchableOpacity
      style={styles.menuCard}
      onPress={() => navigation.navigate(item.screen)}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
        <Ionicons name={item.icon} size={28} color={item.color} />
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={theme.colors.muted} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <HeaderBar 
        title="CafePro" 
        subtitle="Canteen Management System"
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome to CafePro!</Text>
          <Text style={styles.welcomeText}>
            Manage your canteen efficiently. Use the options below to get started.
          </Text>
        </View>

        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle-outline" size={20} color={theme.colors.primary} />
            <Text style={styles.infoTitle}>Quick Tips</Text>
          </View>
          <Text style={styles.infoText}>
            • Use New Order to create orders and generate receipts{'\n'}
            • Check Orders History to review past transactions{'\n'}
            • Manage items with add, edit, and delete options{'\n'}
            • Keep track of stock levels to avoid shortages
          </Text>
        </View>
      </ScrollView>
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
  welcomeSection: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.l,
    marginBottom: theme.spacing.l,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.s,
  },
  welcomeText: {
    fontSize: 14,
    color: theme.colors.muted,
    lineHeight: 22,
  },
  menuGrid: {
    marginBottom: theme.spacing.l,
    gap: theme.spacing.m,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.m,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  infoCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.l,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.xl,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
    gap: theme.spacing.s,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  infoText: {
    fontSize: 13,
    color: theme.colors.muted,
    lineHeight: 22,
  },
});
