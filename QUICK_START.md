# CafePro - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Start the Development Server
```bash
cd c:\Users\basit\CafePro
npm start
```

### Step 2: Launch on Your Device
Choose one:
- **iOS**: Press `i` (requires Mac)
- **Android**: Press `a` (requires Android emulator or device)
- **Web**: Press `w` (instant, no setup needed)
- **Physical Device**: Scan QR code with Expo Go app (download from App Store/Play Store)

### Step 3: Start Using CafePro!
The app will open directly to the Home screen.

---

## 🎯 First Steps

### 1. Add Your First Item
1. Tap **Item Management**
2. Tap the **+** button in the bottom right
3. Fill in the details:
   - **Item Name**: e.g., "Coffee"
   - **Price**: e.g., "50"
   - **Category**: Select from options
   - **Stock**: e.g., "10"
4. Tap **Add Item**

### 2. Create Your First Order
1. Go back to **Home**
2. Tap **New Order**
3. Tap the coffee item you just added
4. Adjust quantity if needed
5. Tap **Checkout**
6. Review the receipt and tap **New Order** to create another

### 3. Check Your Orders
1. Go back to **Home**
2. Tap **Orders History**
3. Tap any order to see full details
4. Tap **Share** to send the receipt

### 4. Manage Stock
1. Go back to **Home**
2. Tap **Stock Management**
3. Use **+** and **-** buttons to adjust stock
4. Changes save automatically

---

## 📱 App Features Overview

| Feature | Access | What it does |
|---------|--------|--------------|
| **Home** | Start screen | Navigation hub |
| **New Order** | Home → New Order | Create orders & receipts |
| **Orders History** | Home → Orders History | View past transactions |
| **Item Management** | Home → Item Management | Add/Edit/Delete items |
| **Stock Management** | Home → Stock Management | Update inventory levels |
| **Receipt** | After checkout | View & share receipts |

---

## 🛠️ Useful Tips

### Hot Reload
Press `r` in the terminal to reload the app when you make code changes.

### Clear Cache
```bash
npm start --clear
```
Use this if the app has display issues.

### Add More Categories
Edit `screens/AddItemScreen.js` and modify the `categories` array:
```javascript
const categories = ['Beverages', 'Snacks', 'Meals', 'Desserts', 'Other', 'Your New Category'];
```

### Change App Colors
Primary color is **#8B4513** (brown). Search and replace in all files to customize.

---

## 📊 Data Persistence

All your data is saved locally on the device:
- **Items** added will persist between sessions
- **Orders** history is saved automatically
- No backend needed for basic operation

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| App won't start | Run `npm start --clear` |
| Connection lost | Check WiFi connection & press `r` to reload |
| Data not saving | Restart app and check device storage |
| Layout issues | Press `r` to hot reload |

---

## 💡 Next Steps

Once you're comfortable with the basics:
1. Customize colors and branding
2. Add more item categories
3. Set up a backend server for cloud sync
4. Add user authentication for multi-user support
5. Integrate with actual payment systems

---

## 📞 Need Help?

- Check the `README.md` for full documentation
- Review code in the `screens/` folder for examples
- See `.github/copilot-instructions.md` for development guidelines

---

**Happy selling! ☕**
