import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import theme from '../utils/theme';

export const HomeScreen = ({ navigation }) => {
  const menuItems = [
    {
      id: 1,
      title: 'New Order',
      subtitle: 'Create a new order',
      screen: 'NewOrder',
      icon: '🛒',
      color: '#4CAF50',
    },
    {
      id: 2,
      title: 'Orders History',
      subtitle: 'View past orders',
      screen: 'OrderHistory',
      icon: '📋',
      color: '#2196F3',
    },
    {
      id: 3,
      title: 'Item Management',
      subtitle: 'Add, edit, delete items',
      screen: 'ItemManagement',
      icon: '📦',
      color: '#FF9800',
    },
    {
      id: 4,
      title: 'Stock Management',
      subtitle: 'Update stock levels',
      screen: 'StockManagement',
      icon: '📊',
      color: '#f44336',
    },
  ];

  const MenuItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.menuCard, { borderBottomColor: item.color }]}
      onPress={() => navigation.navigate(item.screen)}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Text style={styles.icon}>{item.icon}</Text>
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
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
          <Text style={styles.infoTitle}>Quick Tips</Text>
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
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  welcomeSection: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#8B4513',
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  welcomeText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  menuGrid: {
    marginBottom: 20,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderBottomWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#999',
  },
  arrow: {
    fontSize: 20,
    color: '#ccc',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
});
