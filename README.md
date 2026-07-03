# Distributor Core OS - React Native Expo App

A comprehensive B2B SaaS platform for FMCG/Pharma distributors built with React Native and Expo, featuring separate interfaces for retailers and distributor admins.

## Features

### Retailer Flow
- **Product Catalog**: Browse 2,400+ SKUs with category filtering and search
- **Shopping Cart**: Add/remove products with quantity management
- **Checkout**: Seamless order placement
- **Order History**: Track all orders with status updates
- **Dashboard**: Outstanding balance, active schemes, recent orders

### Distributor Admin Flow
- **Dashboard**: KPIs, sales trends, team overview
- **Order Management**: Monitor, process, and manage orders
- **Warehouse**: Picklist generation and barcode scanning
- **Sales Team**: Track team members and regional performance
- **Reports**: Analytics and performance metrics

## Tech Stack

- **Framework**: React Native with Expo
- **State Management**: Redux Toolkit + Redux Persist
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **UI Components**: React Native + Material Community Icons
- **Real-time Sync**: Firestore Real-time updates
- **Maps & Tracking**: React Native Maps
- **Barcode Scanning**: Expo Barcode Scanner
- **Location**: Expo Location
- **Charts**: React Native Chart Kit

## Installation

### Prerequisites
- Node.js (v18+)
- npm or pnpm
- Expo CLI: `npm install -g expo-cli`

### Setup

1. **Install Dependencies**
   ```bash
   pnpm install
   ```

2. **Configure Firebase**
   - Create a Firebase project at firebase.google.com
   - Update `src/config/firebase.ts` with your Firebase credentials
   - Create Firestore collections: `users`, `products`, `orders`

3. **Start Development Server**
   ```bash
   pnpm dev
   ```

4. **Run on Device**
   - Install Expo Go app on iOS/Android
   - Scan the QR code from terminal
   - Or use: `pnpm ios` / `pnpm android` / `pnpm web`

## Project Structure

```
src/
├── config/           # Firebase configuration
├── store/            # Redux store & slices
│   ├── slices/       # Redux slices for state management
│   └── index.ts      # Store configuration
├── services/         # Firebase & API services
│   ├── authService.ts
│   ├── productService.ts
│   └── orderService.ts
├── screens/          # Screen components
│   ├── auth/         # Login, Register, Role Selection
│   ├── retailer/     # Catalog, Cart, Orders
│   ├── distributor/  # Dashboard, Orders, Warehouse
│   ├── warehouse/    # Barcode Scanner
│   └── profile/      # User Profile
├── navigation/       # Navigation structure
│   ├── RootNavigator.tsx
│   ├── AuthNavigator.tsx
│   ├── AppNavigator.tsx
│   ├── RetailerNavigator.tsx
│   └── DistributorNavigator.tsx
└── App.tsx          # Main App component
```

## Mock Data

The app uses mock data by default for demonstration:
- **Demo Retailer Account**: demo@retailer.com / demo123456
- **Demo Distributor Account**: demo@distributor.com / demo123456

## Authentication

Two-tier authentication system:
1. **Role Selection**: Choose between Retailer or Distributor Admin
2. **Login/Register**: Create or access your account
3. **Session Management**: Persistent login using Redux Persist

## Key Screens

### Retailer Interface
- **Home**: Dashboard with balance, schemes, recent orders
- **Browse**: Full product catalog with filtering
- **Cart**: Shopping cart with checkout
- **Orders**: Order history with tracking
- **Profile**: Account information and settings

### Distributor Interface
- **Dashboard**: KPIs and performance metrics
- **Orders**: Order management and processing
- **Warehouse**: Picklist and inventory scanning
- **Sales**: Team management and tracking
- **Reports**: Analytics and reporting
- **Profile**: Account information

## State Management

Using Redux Toolkit with the following slices:
- **auth**: User authentication and profile
- **products**: Product catalog and categories
- **cart**: Shopping cart items and totals
- **orders**: Order history and tracking
- **dashboard**: KPIs and analytics

## Services

### Auth Service
- User registration and login
- Profile management
- Session persistence

### Product Service
- Fetch products with filtering
- Search functionality
- Stock management

### Order Service
- Create orders
- Track order status
- Manage order history

## Firebase Firestore Schema

```javascript
// users collection
{
  uid: string,
  email: string,
  name: string,
  role: string,
  companyName: string,
  phone: string,
  createdAt: timestamp
}

// products collection
{
  id: string,
  sku: string,
  name: string,
  category: string,
  price: number,
  stock: number,
  description: string,
  unit: string
}

// orders collection
{
  id: string,
  userId: string,
  orderNumber: string,
  items: array,
  totalAmount: number,
  status: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Building for Production

### iOS
```bash
pnpm exec eas build --platform ios
```

### Android
```bash
pnpm exec eas build --platform android
```

## Environment Variables

Create `.env` file in the root:
```
FIREBASE_API_KEY=your_key
FIREBASE_AUTH_DOMAIN=your_domain
FIREBASE_PROJECT_ID=your_project
FIREBASE_STORAGE_BUCKET=your_bucket
```

## Future Enhancements

- Real-time order updates using WebSockets
- Advanced barcode scanning with inventory sync
- GPS-based sales rep tracking
- Payment gateway integration
- Email/SMS notifications
- Multi-language support
- Offline mode with sync
- Advanced analytics dashboard

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

Proprietary - Distributor Core OS

## Support

For issues and feature requests, contact: support@distributorcore.os

## Development Notes

- The app uses mock Firebase configuration for demo purposes
- Replace with real Firebase credentials for production
- All screens have stub implementations ready for feature development
- Redux state is persisted across app restarts
- Cart data persists until checkout is completed
