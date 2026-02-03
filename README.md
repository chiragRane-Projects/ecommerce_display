# React Native Shopping App

A mobile ecommerce application built with React Native featuring product browsing, shopping cart, and favorites functionality.

## Features

### Core Functionality
- **Product Catalog**: Browse products with category filters and search
- **Shopping Cart**: Add products to cart with quantity management
- **Favorites**: Save favorite products with local persistence
- **Product Details**: Detailed product view with ratings and descriptions
- **Checkout**: Simple checkout flow with order confirmation

### UI/UX Features
- **Category Filters**: Filter products by electronics, jewelry, clothing
- **Search**: Real-time product search
- **Infinite Scroll**: Load more products automatically
- **Professional Design**: Clean ecommerce-style interface
- **Responsive Layout**: Optimized for mobile devices

## App Structure

```
src/
├── api/                 # API service layer
├── components/          # Reusable UI components
├── hooks/              # Custom React hooks
├── navigation/         # Navigation setup
├── screens/            # App screens
├── store/              # Redux store and slices
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

## Screens

1. **Shop**: Product catalog with filters and search
2. **Product Details**: Individual product view with add to cart
3. **Shopping Cart**: Cart management with checkout
4. **Favorites**: Saved favorite products

## Installation

### Prerequisites
- Node.js (>=18)
- React Native development environment
- Android Studio or Xcode

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **iOS setup** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start Metro**:
   ```bash
   npm start
   ```

4. **Run app**:
   ```bash
   # Android
   npm run android
   
   # iOS
   npm run ios
   ```

## Technical Implementation

### State Management
- Redux Toolkit for predictable state management
- Separate slices for products, cart, and favorites
- AsyncStorage for data persistence

### Performance
- Memoized components to prevent unnecessary re-renders
- Optimized FlatList rendering
- Efficient image loading and caching

### Code Quality
- TypeScript for type safety
- Custom hooks for reusable logic
- Clean component architecture
- Proper error handling

## API

Uses [FakeStore API](https://fakestoreapi.com/) for product data:
- Product listings with pagination
- Product details and images
- Categories and ratings
- No authentication required

## Dependencies

### Core
- React Native 0.83.1
- React 19.2.0
- TypeScript 5.8.3

### State & Navigation
- @reduxjs/toolkit 2.11.2
- react-redux 9.2.0
- @react-navigation/native 7.1.28
- @react-navigation/native-stack 7.12.0

### Storage & UI
- @react-native-async-storage/async-storage 2.2.0
- react-native-safe-area-context 5.6.2
- react-native-screens 4.22.0