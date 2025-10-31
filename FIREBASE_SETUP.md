# Firebase Authentication Setup

This app now includes Firebase authentication with email/password and Google sign-in functionality.

## Firebase Configuration

To complete the setup, you need to:

1. **Create a Firebase Project:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication service
   - Enable Email/Password authentication method
   - Enable Google authentication method

2. **Set up Google Authentication:**
   - In Firebase Console, go to Authentication > Sign-in method
   - Enable Google provider
   - Add your support email
   - Note down the Web client ID

3. **Configure Google Cloud Console:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Select your Firebase project
   - Go to APIs & Services > Credentials
   - Find your OAuth 2.0 client ID for Web application
   - Copy the Client ID

4. **Get Firebase Configuration:**
   - In your Firebase project, go to Project Settings
   - Add a new app (Web, iOS, or Android)
   - Copy the Firebase configuration object

5. **Update Configuration Files:**

   **Update `config/firebase.ts`:**
   ```typescript
   const firebaseConfig = {
     apiKey: "your-actual-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-actual-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "your-actual-sender-id",
     appId: "your-actual-app-id"
   };
   ```

   **Update `services/googleAuth.ts`:**
   ```typescript
   const GOOGLE_WEB_CLIENT_ID = 'your-actual-web-client-id.apps.googleusercontent.com';
   ```

## Features Added

- **Sign In Page** (`/auth/signin`): Email/password and Google authentication
- **Sign Up Page** (`/auth/signup`): User registration with email/password and Google
- **Authentication Context**: Global auth state management with Google support
- **Protected Routes**: Automatic redirect to sign-in when not authenticated
- **Logout Functionality**: Available in the Explore tab
- **Google Sign-In Service**: Handles Google authentication for both web and mobile

## File Structure

```
config/
  firebase.ts           # Firebase configuration with Google provider
services/
  googleAuth.ts         # Google authentication service
contexts/
  AuthContext.tsx       # Authentication context with Google support
app/
  auth/
    _layout.tsx         # Auth stack layout
    signin.tsx          # Sign-in screen with Google button
    signup.tsx          # Sign-up screen with Google button
  _layout.tsx           # Root layout with AuthProvider
  (tabs)/
    explore.tsx         # Updated with logout functionality
```

## Authentication Methods

### Email/Password Authentication
- Traditional sign-up with email and password
- Email and password validation
- Password confirmation for sign-up

### Google Authentication
- One-tap Google Sign-In
- Works on both web and mobile platforms
- Uses Expo AuthSession for mobile
- Uses Firebase popup for web

## Usage

1. Start the app: `npm start`
2. You'll be redirected to the sign-in page
3. Choose to:
   - Sign in with email/password
   - Sign up with email/password
   - Continue with Google (both sign-in and sign-up)
4. Access the main app tabs after authentication
5. Use the logout button in the Explore tab to sign out

## Platform Support

- **Web**: Uses Firebase popup for Google Sign-In
- **iOS/Android**: Uses Expo AuthSession with OAuth flow
- **Deep Linking**: Configured with 'guardioo' scheme for redirect handling

## Security Notes

- Authentication state persists across app restarts
- Form validation is included for email/password authentication
- Error handling displays user-friendly messages
- Google authentication uses secure OAuth 2.0 flow
- Client IDs should be kept secure and not committed to public repositories

## Troubleshooting

- Ensure your Google Cloud Console has the correct redirect URIs configured
- For mobile testing, make sure your development client is registered
- Check that Firebase and Google Cloud projects are linked correctly
- Verify that the Google Sign-In is enabled in Firebase Authentication settings
