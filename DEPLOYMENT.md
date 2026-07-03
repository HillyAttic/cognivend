# Distributor Core OS - Deployment Guide

## Quick Start (Development)

```bash
# Install dependencies
pnpm install

# Start Expo dev server
pnpm dev

# Run on iOS
pnpm ios

# Run on Android
pnpm android

# Run on web
pnpm web
```

## Firebase Setup

### 1. Create Firebase Project
1. Go to [firebase.google.com](https://firebase.google.com)
2. Click "Add Project"
3. Enter project name: "Distributor Core OS"
4. Enable Google Analytics
5. Create project

### 2. Configure Firestore Database
1. In Firebase Console, go to Firestore Database
2. Click "Create database"
3. Select "Start in production mode"
4. Choose location (e.g., us-east1)
5. Create database

### 3. Setup Firebase Collections
Create the following collections in Firestore:

**users** Collection:
```javascript
{
  uid: "string",
  email: "string",
  name: "string",
  role: "enum: retailer|distributor-admin|sales-rep|warehouse",
  companyName: "string",
  phone: "string",
  createdAt: "timestamp"
}
```

**products** Collection:
```javascript
{
  id: "string",
  sku: "string",
  name: "string",
  description: "string",
  category: "enum: beverage|food|pharma|personal-care",
  price: "number",
  stock: "number",
  unit: "string",
  image: "string"
}
```

**orders** Collection:
```javascript
{
  id: "string",
  orderNumber: "string",
  userId: "string",
  items: [
    {
      productId: "string",
      productName: "string",
      quantity: "number",
      price: "number",
      subtotal: "number"
    }
  ],
  totalAmount: "number",
  status: "enum: pending|confirmed|processing|shipped|delivered|cancelled",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 4. Get Firebase Credentials
1. In Firebase Console, go to Project Settings
2. Under "Your apps", click the web app icon
3. Copy the Firebase config object
4. Update `src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID",
};
```

### 5. Enable Firebase Auth
1. In Firebase Console, go to Authentication
2. Click "Get Started"
3. Enable "Email/Password" provider
4. Save

## Environment Variables

Create `.env.local` file:
```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

## Building for Distribution

### EAS Build Setup
```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build for iOS
```bash
eas build --platform ios --auto-submit
```

### Build for Android
```bash
eas build --platform android
```

### Build for Web
```bash
pnpm exec expo export --platform web
# Output will be in dist/ folder
```

## Deployment Platforms

### Deploy Web to Vercel
```bash
pnpm exec expo export --platform web
vercel deploy
```

### Deploy to App Stores

**Apple App Store:**
1. Build: `eas build --platform ios`
2. Submit: `eas submit --platform ios`
3. Use TestFlight for beta testing

**Google Play Store:**
1. Build: `eas build --platform android`
2. Submit: `eas submit --platform android`
3. Use Google Play Console for release management

## Testing Before Deployment

### Functional Testing
- Test authentication flow
- Test product catalog loading
- Test add to cart functionality
- Test checkout process
- Test order history display
- Test profile updates

### Performance Testing
```bash
npx lighthouse-ci autorun
```

### Security Checklist
- [ ] Firebase credentials updated
- [ ] API keys restricted to production domains
- [ ] CORS policies configured
- [ ] RLS (Row Level Security) enabled on Firestore
- [ ] Sensitive data encrypted
- [ ] Error messages don't leak sensitive info

## Monitoring & Analytics

### Firebase Analytics
Already enabled by default. Monitor:
- User acquisition
- Engagement metrics
- Crash reporting
- Performance monitoring

### Error Tracking
Implement Sentry for crash tracking:
```bash
pnpm add @sentry/react-native
```

## Troubleshooting

### Build Failures
1. Clear cache: `rm -rf node_modules && pnpm install`
2. Clear Expo cache: `expo start --clear`
3. Check Node version: `node --version` (requires v18+)

### Firebase Connection Issues
1. Verify config in `src/config/firebase.ts`
2. Check Firestore rules allow your IP
3. Enable Firebase emulator for local testing

### Performance Issues
1. Profile with React DevTools
2. Check Redux state size
3. Optimize re-renders with React.memo
4. Lazy load screens

## Maintenance

### Regular Updates
```bash
# Update dependencies
pnpm update

# Check for security vulnerabilities
pnpm audit
```

### Database Backups
1. Enable Firestore automated backups in console
2. Manual export: Firebase Console > Firestore Database > Export Collection

## Support & Documentation

- React Native: https://reactnative.dev
- Expo: https://expo.dev
- Firebase: https://firebase.google.com/docs
- React Navigation: https://reactnavigation.org
- Redux: https://redux.js.org

## Post-Launch Checklist

- [ ] Firebase project in production mode
- [ ] SSL certificates configured
- [ ] Backups scheduled
- [ ] Monitoring/alerting enabled
- [ ] Analytics dashboard setup
- [ ] Support email configured
- [ ] App Store listings complete
- [ ] Terms & Privacy Policy published
- [ ] User documentation prepared
- [ ] Training completed for support team
