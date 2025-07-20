# Firebase Authentication Setup Guide

This project includes ready-to-use sign-in and sign-up pages with Firebase authentication placeholders. Follow these steps to integrate Firebase Authentication:

## 1. Install Firebase

```bash
npm install firebase
# or
yarn add firebase
# or
pnpm add firebase
```

## 2. Set up Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication in the Firebase console
4. Enable Email/Password and Google sign-in methods
5. Get your Firebase configuration from Project Settings

## 3. Configure Firebase

Replace the placeholder values in `lib/firebase.ts` with your actual Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
};
```

## 4. Update Authentication Hook

In `hooks/use-auth.tsx`, uncomment the Firebase imports and replace the mock functions with actual Firebase calls:

1. Uncomment the Firebase imports at the top
2. Replace the mock functions in useEffect and auth methods
3. Remove the mock user objects and console.log statements

## 5. Test Authentication

1. Start your development server: `npm run dev`
2. Navigate to `/signin` or `/signup`
3. Test email/password and Google authentication

## Available Pages

- **Sign In**: `/signin` - Email/password + Google sign-in
- **Sign Up**: `/signup` - User registration with form validation
- **Protected Routes**: Use the `ProtectedRoute` component to wrap pages that require authentication

## Key Features

✅ Email/password authentication
✅ Google OAuth integration
✅ Password reset functionality
✅ Form validation
✅ Loading states
✅ Error handling
✅ Responsive design
✅ TypeScript support
✅ Context-based auth state management
✅ Protected route component

## Usage Examples

### Protect a page:

```tsx
import ProtectedRoute from "@/components/protected-route";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <div>Your protected content here</div>
    </ProtectedRoute>
  );
}
```

### Use auth in components:

```tsx
import { useAuth } from "@/hooks/use-auth";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <div>
      {user ? (
        <button onClick={logout}>Sign Out</button>
      ) : (
        <Link href="/signin">Sign In</Link>
      )}
    </div>
  );
}
```

## Environment Variables (Optional)

For better security, you can move Firebase config to environment variables:

Create `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

Then update `lib/firebase.ts` to use these variables.

## Next Steps

1. Install Firebase: `npm install firebase`
2. Replace placeholder config in `lib/firebase.ts`
3. Uncomment Firebase code in `hooks/use-auth.tsx`
4. Set up your Firebase project with Authentication enabled
5. Test the authentication flow

The authentication system is now ready to use throughout your application!
