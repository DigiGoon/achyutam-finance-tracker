# Financial Tracker

An internal financial tracking application for monitoring cash collections, expenses, and purchase order payments.

## Features

- **Cash Collections**: Track incoming cash from multiple sources (Achyutam Fruitam FrizBee, Achyutam Fruitam Satellite, Other)
- **Expense Tracking**: Record and categorize all business expenses
- **Real-time Dashboard**: View current cash balance and financial summaries
- **CSV Exports**: Export data for external analysis
- **Audit Logging**: Track all actions for accountability
- **PWA Support**: Works offline and can be installed on mobile devices
- **Mobile-First Design**: Optimized for use on phones and tablets

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore + Authentication)
- **Charts**: Recharts
- **Build Tool**: Vite
- **PWA**: Vite PWA Plugin

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account (free tier)

## Setup Instructions

### 1. Clone and Install

```bash
cd financial-tracker
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password provider)
4. Enable **Firestore Database** (start in test mode for development)
5. Go to Project Settings > General > Your apps
6. Click the web icon (</>) to create a web app
7. Copy the Firebase configuration

### 3. Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
   ```

### 4. Create Firebase User

1. In Firebase Console, go to Authentication > Users
2. Click "Add user"
3. Enter email and password for shared team access
4. Share these credentials with your 4 team members

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder with PWA assets.

## Deployment

### Firebase Hosting (Recommended)

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize hosting:
   ```bash
   firebase init hosting
   ```
   - Select your project
   - Set public directory to `dist`
   - Configure as single-page app: Yes

4. Deploy:
   ```bash
   firebase deploy
   ```

### Alternative: Vercel/Netlify

Build the project and deploy the `dist` folder to any static hosting service.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout.tsx
│   └── Navigation.tsx
├── pages/           # Page components
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Collections.tsx
│   ├── Expenses.tsx
│   ├── Reports.tsx
│   └── ActivityLog.tsx
├── context/         # React context providers
│   └── AuthContext.tsx
├── config/          # Configuration files
│   └── firebase.ts
├── services/        # Business logic & API calls
│   └── firestore.ts
├── types/           # TypeScript type definitions
│   └── index.ts
├── constants/       # App constants
│   └── index.ts
└── utils/           # Utility functions
    └── index.ts
```

## Data Models

### Cash Collection
- Amount (INR)
- Source (Achyutam Fruitam FrizBee/Achyutam Fruitam Satellite/Other)
- Collector name
- Collection date
- Notes

### Expense
- Amount (INR)
- Category (Shop Groceries, Shop Orders, etc.)
- Description
- Payer name
- Payee name
- Payment method
- Transaction date
- Notes

## Expense Categories

1. Shop Groceries
2. Shop Orders
3. Withdrawals from Shop
4. Purchase Orders
5. Utilities
6. Salaries/Wages
7. Transportation
8. Miscellaneous

## Development Roadmap

### Sprint 1: Foundation (Week 1)
- [x] Project setup with React + Vite + TypeScript
- [x] Firebase integration
- [x] Authentication system
- [x] Basic navigation and layout
- [x] PWA configuration

### Sprint 2: Core Features (Week 2)
- [ ] Cash collections CRUD
- [ ] Expense tracking CRUD
- [ ] Data persistence with Firestore

### Sprint 3: Dashboard (Week 3)
- [ ] Real-time balance calculation
- [ ] Charts and visualizations
- [ ] Recent activity feed

### Sprint 4: Reports & Polish (Week 4)
- [ ] CSV export functionality
- [ ] Activity logging
- [ ] Mobile optimization
- [ ] Testing and deployment

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## Offline Support

The app uses Firebase's IndexedDB persistence to work offline:
- Data is cached locally
- Changes sync automatically when connection is restored
- Read operations work offline
- Write operations queue and sync later

## Security Notes

- This is an internal tool with shared credentials
- All team members have full access
- Firebase security rules should be configured for production
- Consider enabling Firebase App Check for additional security

## Troubleshooting

### Common Issues

**1. Firebase connection errors**
- Check that `.env` file is created and has correct values
- Ensure Firebase project is properly configured

**2. PWA not working offline**
- Make sure service worker is registered
- Check browser console for errors
- Try unregistering and re-registering service worker

**3. Build fails**
- Delete `node_modules` and run `npm install` again
- Check Node.js version (18+)

## License

Internal use only - Not for public distribution

## Support

For issues or questions, contact the development team.