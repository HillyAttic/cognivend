# Distributor Core OS - Architecture & Technical Design

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native Application                  │
│                      (Expo + TypeScript)                     │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              React Navigation (v6.1+)                       │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Root Navigator                                        │ │
│  │  ├── Auth Stack (Role → Login → Register)            │ │
│  │  └── App Stack                                        │ │
│  │       ├── Retailer Navigation (5 tabs)               │ │
│  │       └── Distributor Navigation (5 tabs)            │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Redux Store (Redux Toolkit)                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ State Slices:                                        │  │
│  │  ├── auth      → User, Token, Loading State         │  │
│  │  ├── products  → Catalog, Filters, Cache            │  │
│  │  ├── cart      → Items, Total, Quantities           │  │
│  │  ├── orders    → History, Status, Details           │  │
│  │  └── dashboard → KPIs, Metrics, Charts              │  │
│  │                                                      │  │
│  │ Middleware:                                          │  │
│  │  ├── Redux Persist (AsyncStorage)                   │  │
│  │  └── Redux Logger (Development)                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Service Layer                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Authentication Service       Product Service      │    │
│  │  ├── Firebase Auth           ├── Fetch Products   │    │
│  │  ├── Login/Register          ├── Filter/Search    │    │
│  │  ├── Logout                  └── Mock Data Store  │    │
│  │  └── Session Management                           │    │
│  │                                                    │    │
│  │ Order Service                                      │    │
│  │  ├── Create Order                                 │    │
│  │  ├── Fetch Orders                                 │    │
│  │  ├── Update Status                                │    │
│  │  └── Calculate Totals                             │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend/External Services                      │
│  ┌──────────────────────────────────────────────────┐      │
│  │ Firebase                                         │      │
│  │  ├── Authentication                             │      │
│  │  ├── Firestore Database                         │      │
│  │  └── Cloud Storage                              │      │
│  │                                                  │      │
│  │ Payment Gateway (Ready)                          │      │
│  │ Maps API (Ready)                                 │      │
│  │ Push Notifications (Ready)                       │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## Navigation Architecture

```
RootNavigator (Conditional)
│
├── Unauthenticated State
│   │
│   └── AuthNavigator
│       ├── RoleSelectionScreen
│       ├── LoginScreen
│       └── RegisterScreen
│
└── Authenticated State
    │
    ├── if role === "retailer"
    │   │
    │   └── RetailerNavigator (Bottom Tabs)
    │       ├── HomeTab → RetailerHomeScreen
    │       ├── CatalogTab → CatalogScreen → ProductDetailsScreen
    │       ├── CartTab → CartScreen → CheckoutScreen
    │       ├── OrdersTab → OrderHistoryScreen
    │       └── ProfileTab → ProfileScreen
    │
    └── if role === "distributor"
        │
        └── DistributorNavigator (Bottom Tabs)
            ├── DashboardTab → DistributorHomeScreen
            ├── OrdersTab → OrderManagementScreen
            ├── PicklistTab → PicklistScreen
            ├── SalesTab → SalesTeamScreen
            ├── ReportsTab → ReportsScreen
            └── ProfileTab → ProfileScreen
```

---

## State Management Flow

### Redux Store Structure
```
store/
├── state
│   ├── auth
│   │   ├── user
│   │   │   ├── uid
│   │   │   ├── email
│   │   │   ├── name
│   │   │   ├── role (retailer|distributor)
│   │   │   ├── companyName
│   │   │   ├── phone
│   │   │   └── createdAt
│   │   ├── token
│   │   ├── isLoading
│   │   └── error
│   │
│   ├── products
│   │   ├── items[] (Product[])
│   │   ├── selectedCategory
│   │   ├── isLoading
│   │   └── error
│   │
│   ├── cart
│   │   ├── items[] ({product, quantity}[])
│   │   ├── totalAmount
│   │   └── error
│   │
│   ├── orders
│   │   ├── items[] (Order[])
│   │   ├── isLoading
│   │   └── error
│   │
│   └── dashboard
│       ├── metrics
│       │   ├── totalOrders
│       │   ├── totalRevenue
│       │   ├── avgOrderValue
│       │   ├── pendingOrders
│       │   ├── deliveredToday
│       │   ├── salesTarget
│       │   └── salesAchieved
│       ├── topSalesReps[]
│       ├── isLoading
│       └── error
│
└── middleware
    ├── persist (AsyncStorage)
    └── logger (Dev)
```

### Data Flow Example: Adding to Cart

```
1. User Action
   └── CatalogScreen: User taps "Add to Cart"

2. Dispatch Action
   └── dispatch(addToCart({product, quantity}))

3. Redux Reducer
   └── cartSlice.addToCart()
       ├── Adds item to cart.items
       ├── Recalculates cart.totalAmount
       └── Updates state

4. Middleware Processing
   └── Redux Persist
       └── Saves updated state to AsyncStorage

5. Selectors & Re-render
   └── Components subscribed to cart state
       └── CartScreen, Badge, etc. re-render with new data

6. Backend Sync (When implemented)
   └── Action thunk to save to Firestore
```

---

## Data Models

### User Model
```typescript
interface User {
  uid: string;              // Firebase UID
  email: string;
  name: string;
  role: "retailer" | "distributor";
  companyName: string;
  phone: string;
  createdAt: string;        // ISO timestamp
  updatedAt: string;
  profileImage?: string;    // Storage URL
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}
```

### Product Model
```typescript
interface Product {
  id: string;
  name: string;
  sku: string;              // Stock Keeping Unit
  description: string;
  category: "food" | "beverage" | "pharma" | "personal-care";
  price: number;            // USD
  stock: number;
  unit: string;             // "pack", "case", "bottle", etc.
  imageUrl?: string;
  minimumOrderQty: number;
  maxOrderQty: number;
  vendorId: string;
  createdAt: string;
  updatedAt: string;
}
```

### Cart Item Model
```typescript
interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}
```

### Order Model
```typescript
interface Order {
  id: string;
  orderNumber: string;      // Format: #ORD-00001
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shippingAddress: Address;
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}
```

### Dashboard Metrics Model
```typescript
interface DashboardMetrics {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  pendingOrders: number;
  deliveredToday: number;
  salesTarget: number;
  salesAchieved: number;
  outstandingBalance: number;
}

interface SalesRep {
  id: string;
  name: string;
  region: string;
  sales: number;
  target: number;
  orders: number;
  status: "active" | "inactive";
  lastOrder: string;
}
```

---

## Service Layer Architecture

### Authentication Service
```typescript
authService.ts
├── login(email, password)
│   ├── Call Firebase Auth
│   ├── Create user session
│   └── Return user + token
├── register(userData)
│   ├── Create Firebase account
│   ├── Create Firestore user doc
│   └── Return user + token
├── logout()
│   ├── Clear Firebase session
│   ├── Clear local token
│   └── Return void
└── getCurrentUser()
    └── Return cached user or fetch
```

### Product Service
```typescript
productService.ts
├── getProducts(filters?)
│   ├── Fetch from Firestore (or API)
│   ├── Apply category filter if provided
│   └── Return Product[]
├── searchProducts(query)
│   ├── Query by name or SKU
│   └── Return Product[]
├── getProductById(id)
│   ├── Fetch single product
│   └── Return Product
└── getCategories()
    └── Return string[]
```

### Order Service
```typescript
orderService.ts
├── createOrder(userId, items, total)
│   ├── Validate order data
│   ├── Save to Firestore
│   └── Return Order with ID
├── getOrders(userId)
│   ├── Query orders by user
│   ├── Sort by date DESC
│   └── Return Order[]
├── updateOrderStatus(orderId, status)
│   ├── Update in Firestore
│   └── Trigger notifications
└── getAllOrders() [Admin]
    └── Fetch all orders with pagination
```

---

## Component Architecture

### Screen Hierarchy
```
RetailerHomeScreen
├── Header (Welcome + Avatar)
├── BalanceCard
├── BrowseCard
├── SchemeCard
├── OrderCard (Multiple)
└── StatsContainer

CatalogScreen
├── SearchBar
├── CategoryFilter (Horizontal scroll)
├── ProductGrid
│   └── ProductCard (Multiple)
│       ├── ProductImage
│       ├── ProductName
│       ├── ProductSku
│       └── AddButton
└── EmptyState (if no products)

CartScreen
├── CartItem (Multiple)
│   ├── ItemImage
│   ├── ItemDetails
│   ├── QuantityControl
│   └── DeleteButton
├── TotalSection
└── CheckoutButton

DistributorHomeScreen
├── Header (Welcome + Avatar)
├── StatsGrid (4 cards)
├── SalesTargetCard
├── AlertCard (if pending orders)
├── SalesRepsList
└── QuickActionsGrid

OrderManagementScreen
├── SearchBar
├── FilterButtons (Status)
└── OrderList
    └── OrderCard (Multiple)
        ├── OrderHeader
        ├── OrderDetails
        ├── ViewButton
        └── StatusBadge
```

---

## Data Flow Diagrams

### Login Flow
```
LoginScreen
    │
    ├─→ User enters email & password
    │
    ├─→ dispatch(handleLogin)
    │   │
    │   └─→ authService.login(email, password)
    │       │
    │       └─→ Firebase Auth
    │           ├─→ Verify credentials
    │           └─→ Return user + token
    │
    ├─→ Redux Auth Slice
    │   ├─→ Save user to state.auth.user
    │   ├─→ Save token to state.auth.token
    │   └─→ Set loading = false
    │
    ├─→ Redux Persist
    │   └─→ Save to AsyncStorage
    │
    └─→ Navigation
        └─→ Conditional render → AppNavigator
            └─→ Route to Retailer or Distributor
```

### Add to Cart Flow
```
ProductDetailsScreen
    │
    ├─→ User increments quantity
    │
    ├─→ dispatch(addToCart({product, quantity}))
    │
    ├─→ Redux Cart Slice
    │   ├─→ Check if product already in cart
    │   │   ├─→ If yes: update quantity
    │   │   └─→ If no: add new item
    │   └─→ Recalculate totalAmount
    │
    ├─→ Redux Persist
    │   └─→ Save cart state to AsyncStorage
    │
    └─→ Components Subscribe & Re-render
        ├─→ CartScreen (updated items)
        ├─→ CartBadge (item count)
        └─→ TotalBadge (amount)
```

### Place Order Flow
```
CheckoutScreen
    │
    ├─→ User taps "Place Order"
    │
    ├─→ dispatch(createOrder)
    │   │
    │   ├─→ Validate order data
    │   │
    │   └─→ orderService.createOrder()
    │       │
    │       └─→ Firestore
    │           ├─→ Create order document
    │           ├─→ Deduct inventory
    │           └─→ Generate order number
    │
    ├─→ Redux Order Slice
    │   ├─→ Add to orders.items
    │   └─→ Trigger success alert
    │
    ├─→ Redux Cart Slice
    │   └─→ clearCart() → items = []
    │
    └─→ Navigation
        └─→ Pop to OrderHistoryScreen
            └─→ Show new order at top
```

---

## Error Handling Strategy

```
Try-Catch Pattern in Services
    │
    ├─→ Success Path
    │   └─→ Return data
    │       └─→ Redux reducer processes
    │           └─→ UI updates automatically
    │
    └─→ Error Path
        ├─→ Log error
        ├─→ Create error object
        ├─→ Redux error reducer
        ├─→ UI shows error Alert
        └─→ User can retry

Redux Error State
    └─→ state[slice].error
        ├─→ null (no error)
        ├─→ { code, message } (error object)
        └─→ Reset on retry or success
```

---

## Performance Optimization

### Code Splitting
```
Lazy Loading Opportunities:
├── Screen components (navigation-based)
├── Heavy business logic (separate utils)
└── Large lists (virtualization)
```

### Memoization
```
useMemo() for:
├── Filtered/sorted lists
├── Calculations (totals, percentages)
└── Complex object transformations

memo() for:
├── ProductCard (frequently re-renders)
├── OrderCard (frequently re-renders)
└── StatCard (frequently re-renders)
```

### Caching Strategy
```
AsyncStorage
├── Auth state (user, token)
├── Cart state
├── Recent orders
└── User preferences

Redux State
├── Product catalog (1 day TTL)
├── Order history (realtime)
└── Dashboard metrics (5 min TTL)
```

---

## Testing Architecture

### Unit Tests
```
services/
├── authService.test.ts
├── productService.test.ts
└── orderService.test.ts

store/
├── authSlice.test.ts
├── cartSlice.test.ts
└── orderSlice.test.ts
```

### Component Tests
```
screens/
├── CatalogScreen.test.tsx
├── CartScreen.test.tsx
└── DistributorHomeScreen.test.tsx
```

### Integration Tests
```
flows/
├── login-to-dashboard.test.ts
├── browse-to-checkout.test.ts
└── order-to-history.test.ts
```

---

## Deployment Architecture

```
Development
    ↓
Staging (Expo Preview)
    ↓
Production Build
    ├─→ EAS Build (iOS + Android)
    ├─→ Code signing
    └─→ App Store Submit
        ├─→ Apple App Store
        └─→ Google Play Store
```

---

## Security Architecture

```
Authentication
└─→ Firebase Auth
    ├─→ Email/Password hashing
    ├─→ Token generation (JWT)
    ├─→ Token verification
    └─→ Session management

Data Protection
├─→ AsyncStorage encryption (device)
├─→ HTTPS for all API calls
└─→ Firebase Security Rules

Authorization
├─→ Role-based access (retailer vs distributor)
├─→ User-scoped data queries
└─→ Admin-only operations
```

---

## Summary

This architecture provides:
- ✓ Clear separation of concerns
- ✓ Scalable state management
- ✓ Modular service layer
- ✓ Flexible navigation
- ✓ Type-safe TypeScript implementation
- ✓ Performance optimizations
- ✓ Error handling patterns
- ✓ Security best practices
- ✓ Testing structure
- ✓ Deployment readiness

All components work together to create a cohesive, maintainable, and scalable application.
