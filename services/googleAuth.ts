// Demo Authentication Service - No Firebase dependencies

// Demo user data for testing
const DEMO_USERS = [
  {
    uid: 'demo-user-1',
    email: 'demo@example.com',
    displayName: 'Demo User',
    photoURL: 'https://via.placeholder.com/150?text=Demo+User',
    emailVerified: true,
  },
  {
    uid: 'demo-user-2',
    email: 'test@example.com',
    displayName: 'Test User',
    photoURL: 'https://via.placeholder.com/150?text=Test+User',
    emailVerified: true,
  },
];

// Demo sign-in function - simulates Google Sign-In
export const signInWithGoogle = async () => {
  try {
    console.log('Demo: Starting Google Sign-In simulation...');
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return a demo user (you can randomize this or make it selectable)
    const demoUser = DEMO_USERS[0];
    
    console.log('Demo: Sign-in successful!', demoUser);
    return demoUser;
  } catch (error) {
    console.error('Demo Sign-In Error:', error);
    throw error;
  }
};

// Demo email/password sign-in function
export const signInWithEmailAndPassword = async (email: string, password: string) => {
  try {
    console.log('Demo: Starting email/password sign-in simulation...');
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simple demo validation
    if (email === 'demo@example.com' && password === 'demo123') {
      const demoUser = DEMO_USERS[0];
      console.log('Demo: Email sign-in successful!', demoUser);
      return demoUser;
    } else if (email === 'test@example.com' && password === 'test123') {
      const testUser = DEMO_USERS[1];
      console.log('Demo: Email sign-in successful!', testUser);
      return testUser;
    } else {
      throw new Error('Invalid email or password. Try: demo@example.com/demo123 or test@example.com/test123');
    }
  } catch (error) {
    console.error('Demo Email Sign-In Error:', error);
    throw error;
  }
};

// Demo sign-up function
export const createUserWithEmailAndPassword = async (email: string, password: string, displayName?: string) => {
  try {
    console.log('Demo: Starting user creation simulation...');
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Create a new demo user
    const newUser = {
      uid: `demo-user-${Date.now()}`,
      email,
      displayName: displayName || 'New Demo User',
      photoURL: `https://via.placeholder.com/150?text=${encodeURIComponent(displayName || 'New User')}`,
      emailVerified: false,
    };
    
    console.log('Demo: User creation successful!', newUser);
    return newUser;
  } catch (error) {
    console.error('Demo User Creation Error:', error);
    throw error;
  }
};

// Demo sign-out function
export const signOut = async () => {
  try {
    console.log('Demo: Signing out...');
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Demo: Sign-out successful!');
    return true;
  } catch (error) {
    console.error('Demo Sign-Out Error:', error);
    throw error;
  }
};
