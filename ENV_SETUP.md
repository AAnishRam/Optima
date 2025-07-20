# Environment Variables Setup

This project uses environment variables to store sensitive Firebase configuration values.

## Setup Instructions

1. Copy `.env.example` to `.env.local`:

   ```
   copy .env.example .env.local
   ```

2. Update `.env.local` with your actual Firebase project values:
   - Go to your Firebase Console
   - Select your project
   - Go to Project Settings → General tab
   - Scroll down to "Your apps" section
   - Copy the config values to your `.env.local` file

## Environment Variables

All Firebase configuration variables must be prefixed with `NEXT_PUBLIC_` to be accessible in the browser:

- `NEXT_PUBLIC_FIREBASE_API_KEY` - Your Firebase API key
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` - Your Firebase auth domain
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID` - Your Firebase project ID
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` - Your Firebase storage bucket
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` - Your Firebase messaging sender ID
- `NEXT_PUBLIC_FIREBASE_APP_ID` - Your Firebase app ID
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` - Your Firebase measurement ID (optional)

## Security Notes

- Never commit `.env.local` to version control
- The `.env.example` file should only contain placeholder values
- Firebase config values are public by design but should still be managed through environment variables for easier deployment and configuration management
