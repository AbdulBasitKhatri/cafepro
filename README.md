# CafePro - Canteen Management App

CafePro is a React Native Expo application designed to streamline canteen management with features for item management, stock tracking, order creation, and receipt generation.

## Features

✨ **Item Management**
- Add new items with name, price, and category
- Edit existing items
- Delete items with confirmation
- Organize items by category (Beverages, Snacks, Meals, Desserts, Other)

📊 **Stock Management**
- View all items with current stock levels
- Easily increment/decrement stock using +/- buttons
- Search items by name
- Visual indicators for low stock items

🛒 **New Order**
- Browse menu items with real-time stock status
- Add items to cart
- Adjust quantities with real-time validation
- View cart with item totals
- Checkout with automatic receipt generation

🧾 **Receipt Generation**
- Professional receipts with order details
- Display order ID, timestamp, items, and total cost
- Include 5% tax calculation
- Share receipts via messaging
- Print receipts (UI ready for printer integration)

📋 **Orders History**
- View all past orders sorted by date
- Quick preview of items in each order
- View detailed receipts for any order
- Access order totals and timestamps

## Getting Started

### Prerequisites
- Node.js and npm installed
- Expo CLI installed (`npm install -g expo-cli`)
- React Native development environment set up

### Installation

1. Navigate to the project directory:
```bash
cd CafePro
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

4. Open the app on your device:
- **iOS**: Press `i` to open iOS Simulator
- **Android**: Press `a` to open Android Emulator
- **Web**: Press `w` to open in web browser
- **Physical Device**: Scan QR code with Expo Go app

## Project Structure

```
CafePro/
├── app/                    # Navigation configuration
├── screens/               # Screen components
│   ├── HomeScreen.js
│   ├── NewOrderScreen.js
│   ├── ItemManagementScreen.js
│   ├── StockManagementScreen.js
│   ├── OrderHistoryScreen.js
│   ├── ReceiptScreen.js
│   ├── AddItemScreen.js
│   ├── UpdateStockScreen.js
│   └── DeleteItemScreen.js
├── components/            # Reusable components
│   ├── ItemCard.js
│   ├── OrderHistoryItem.js
│   └── HeaderBar.js
├── utils/                # Utility functions
│   ├── storage.js        # AsyncStorage for data persistence
│   └── receipt.js        # Receipt generation functions
├── App.js               # Main app with navigation
├── app.json            # Expo configuration
└── package.json        # Dependencies
```

## Usage

### Home Screen
- Central hub for navigating to all app features
- Quick tips for first-time users

### Adding Items
1. Navigate to **Item Management**
2. Tap the `+` button to add a new item
3. Fill in item details (name, price, category)
4. Tap "Add Item" to save

### Creating an Order
1. Navigate to **New Order**
2. Browse available items
3. Tap items to add them to cart
4. Adjust quantities using +/- buttons
5. Tap "Checkout" to finalize
6. View and share the receipt

### Managing Stock
1. Navigate to **Stock Management**
2. Use +/- buttons or type directly in the quantity field
3. Changes are saved automatically

### Viewing Orders
1. Navigate to **Orders History**
2. Tap any order to view detailed receipt
3. Share or print the receipt

## Technology Stack

- **React Native**: Cross-platform mobile framework
- **Expo**: Simplified React Native development
- **React Navigation**: In-app navigation
- **AsyncStorage**: Local data persistence
- **Gesture Handler**: Native gesture handling
- **Reanimated**: Smooth animations

## Dependencies

Key packages:
- `expo`: Development framework
- `react-native`: Mobile framework
- `@react-navigation/native`: Navigation
- `@react-native-async-storage/async-storage`: Data persistence
- `react-native-gesture-handler`: Gesture support
- `react-native-reanimated`: Animation library

## Data Storage

CafePro uses **AsyncStorage** for local data persistence:
- **Items**: Stored with ID, name, price, quantity, and category
- **Orders**: Stored with ID, timestamp, and items list

All data is stored locally on the device and persists between app sessions.

## Features Roadmap

- 🔄 Cloud synchronization
- 📱 Multi-user support with login
- 🖨️ Printer integration
- 📈 Sales analytics and reports
- 🎨 Customizable themes
- 🔔 Low stock notifications
- 💰 Payment integration
- 📊 Daily/Weekly sales reports

## Troubleshooting

**App won't start:**
- Clear cache: `expo start --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

**Data not persisting:**
- Check AsyncStorage permissions
- Ensure device storage is available

**Navigation issues:**
- Clear React Navigation state: `npm start --clear`

## Contributing

To add new features or fix bugs:
1. Create a new branch
2. Make your changes
3. Test thoroughly on both platforms
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue in the project repository.

---

**Happy Cafe Managing! ☕**
