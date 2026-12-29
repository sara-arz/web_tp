# TechNest Mobile

## Technologies Used

- React Native and Expo SDK 58 (Expo Go)
- JavaScript and Fetch API
- React Navigation (native stack)
- AsyncStorage
- @expo/vector-icons (Ionicons)

## Main Screens

| Screen               | Description                                    |
| -------------------- | ---------------------------------------------- |
| LoginScreen          | Login, registration and guest access           |
| ProductsScreen       | Displays, searches, filters and sorts products |
| ProductDetailsScreen | Displays individual product information        |
| CartScreen           | Manages cart items and checkout                |
| WishlistScreen       | Displays saved products                        |

## Features

- Browse and search products, and filter them by brand.
- Sort products by price.
- View product details and stock.
- Register, log in, or continue as a guest.
- Manage cart and wishlist, saved for authenticated users.
- Checkout requires login; a guest's cart is kept.

## Installation and Running

Start the [backend](../backend/README.md) first. Then, in another terminal:

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go (phone on the same Wi-Fi as the computer), or press `a` for the Android emulator.

The API URL is detected automatically (`src/config.js`). To set it manually:

```bash
EXPO_PUBLIC_API_URL=http://YOUR_IP:3000/api npx expo start
```
