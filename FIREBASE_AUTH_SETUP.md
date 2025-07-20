# Firebase Authentication Troubleshooting Guide

## ✅ Configuration Applied

Your Firebase configuration has been successfully updated with real Firebase credentials and the auth hook now uses actual Firebase functions instead of mocks.

## 🔧 Next Steps to Enable Firebase Auth

### 1. Enable Authentication Methods in Firebase Console

Visit your [Firebase Console](https://console.firebase.google.com/project/optima-finops/authentication/providers) and enable:

#### Email/Password Authentication:

1. Go to Authentication > Sign-in method
2. Click "Email/Password"
3. Enable the first toggle (Email/Password)
4. Save changes

#### Google Authentication:

1. Go to Authentication > Sign-in method
2. Click "Google"
3. Enable the toggle
4. Select your project support email
5. Save changes

### 2. Configure Authorized Domains

In Firebase Console > Authentication > Settings:

- Add your development domain: `localhost`
- Add your production domain when you deploy

### 3. Common Issues & Solutions

#### Issue: "auth/operation-not-allowed"

**Solution:** Enable the authentication method in Firebase Console (see step 1 above)

#### Issue: "auth/unauthorized-domain"

**Solution:** Add your domain to authorized domains in Firebase Console

#### Issue: "auth/popup-blocked"

**Solution:** For Google sign-in, ensure popups are allowed or use redirect method

#### Issue: "auth/network-request-failed"

**Solution:** Check internet connection and Firebase project settings

### 4. Testing Authentication

1. Start your development server: `npm run dev`
2. Navigate to: http://localhost:3000/signin
3. Try creating an account with email/password
4. After successful login, you'll be redirected to the home page (/) which acts as your dashboard
5. Check Firebase Console > Authentication > Users to see if users are created

### 5. Debug Information

If you're still having issues:

1. Open browser Developer Tools (F12)
2. Check the Console tab for error messages
3. Check the Network tab for failed requests
4. Look for specific error codes (auth/xxx)

### 6. Firebase Project Settings

Your current project:

- Project ID: `optima-finops`
- Auth Domain: `optima-finops.firebaseapp.com`

Make sure these match your Firebase Console project.

## 🚀 Ready to Test!

Your authentication system should now work with:

- ✅ Email/Password sign up and sign in
- ✅ Google OAuth sign in
- ✅ Password reset
- ✅ User session management
- ✅ Automatic redirects after auth
- ✅ Protected routes

Navigate to `/signin` or `/signup` to test!
