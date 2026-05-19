import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { HomeScreen } from './screens/HomeScreen';
import { NewOrderScreen } from './screens/NewOrderScreen';
import { OrderHistoryScreen } from './screens/OrderHistoryScreen';
import { ItemManagementScreen } from './screens/ItemManagementScreen';
import { StockManagementScreen } from './screens/StockManagementScreen';
import { AddItemScreen } from './screens/AddItemScreen';
import { ReceiptScreen } from './screens/ReceiptScreen';
import { DeleteItemScreen } from './screens/DeleteItemScreen';
import { UpdateStockScreen } from './screens/UpdateStockScreen';

const Stack = createNativeStackNavigator();

const navigationOptions = {
  headerShown: false,
  animationEnabled: true,
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={navigationOptions}>
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'CafePro' }}
          />
          <Stack.Screen 
            name="NewOrder" 
            component={NewOrderScreen}
            options={{ title: 'New Order' }}
          />
          <Stack.Screen 
            name="OrderHistory" 
            component={OrderHistoryScreen}
            options={{ title: 'Orders History' }}
          />
          <Stack.Screen 
            name="ItemManagement" 
            component={ItemManagementScreen}
            options={{ title: 'Item Management' }}
          />
          <Stack.Screen 
            name="StockManagement" 
            component={StockManagementScreen}
            options={{ title: 'Stock Management' }}
          />
          <Stack.Screen 
            name="AddItem" 
            component={AddItemScreen}
            options={{ title: 'Add Item' }}
          />
          <Stack.Screen 
            name="EditItem" 
            component={AddItemScreen}
            options={{ title: 'Edit Item' }}
          />
          <Stack.Screen 
            name="Receipt" 
            component={ReceiptScreen}
            options={{ title: 'Receipt' }}
          />
          <Stack.Screen 
            name="DeleteItem" 
            component={DeleteItemScreen}
            options={{ title: 'Delete Item' }}
          />
          <Stack.Screen 
            name="UpdateStock" 
            component={UpdateStockScreen}
            options={{ title: 'Update Stock' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
