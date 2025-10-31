import { db } from '@/config/firebase';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    Timestamp,
    updateDoc,
    where
} from 'firebase/firestore';

export interface TouristProfile {
  id?: string;
  fullName: string;
  nationality: string;
  passportNumber: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  profileImageLink: string;
  // Backwards compatibility with older documents
  photoURL?: string;
  createdAt: Timestamp | any;
  verified: boolean;
  blockchainId?: string | null;
}

// Collection name
const COLLECTION_NAME = 'tourist-profiles';

/**
 * Create a new tourist profile
 */
export const createTouristProfile = async (
  profileData: Omit<TouristProfile, 'id' | 'createdAt' | 'verified' | 'blockchainId' | 'photoURL'>
): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...profileData,
      createdAt: serverTimestamp(),
      verified: false,
      blockchainId: null,
    });
    
    console.log('Tourist profile created with ID: ', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error creating tourist profile:', error);
    throw error;
  }
};

/**
 * Get all tourist profiles
 */
export const getTouristProfiles = async (): Promise<TouristProfile[]> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const profiles: TouristProfile[] = [];
    querySnapshot.forEach((doc) => {
      profiles.push({
        id: doc.id,
        ...doc.data(),
      } as TouristProfile);
    });
    
    return profiles;
  } catch (error) {
    console.error('Error getting tourist profiles:', error);
    throw error;
  }
};

/**
 * Get tourist profile by passport number
 */
export const getTouristProfileByPassport = async (passportNumber: string): Promise<TouristProfile | null> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), where('passportNumber', '==', passportNumber));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }
    
    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
    } as TouristProfile;
  } catch (error) {
    console.error('Error getting tourist profile by passport:', error);
    throw error;
  }
};

/**
 * Update tourist profile verification status
 */
export const updateTouristProfileVerification = async (profileId: string, verified: boolean): Promise<void> => {
  try {
    const profileRef = doc(db, COLLECTION_NAME, profileId);
    await updateDoc(profileRef, {
      verified,
      verifiedAt: verified ? serverTimestamp() : null,
    });
    
    console.log('Tourist profile verification updated:', profileId, verified);
  } catch (error) {
    console.error('Error updating verification status:', error);
    throw error;
  }
};

/**
 * Update tourist profile blockchain ID
 */
export const updateTouristProfileBlockchainId = async (profileId: string, blockchainId: string): Promise<void> => {
  try {
    const profileRef = doc(db, COLLECTION_NAME, profileId);
    await updateDoc(profileRef, {
      blockchainId,
      blockchainLinkedAt: serverTimestamp(),
    });
    
    console.log('Tourist profile blockchain ID updated:', profileId, blockchainId);
  } catch (error) {
    console.error('Error updating blockchain ID:', error);
    throw error;
  }
};

/**
 * Delete tourist profile
 */
export const deleteTouristProfile = async (profileId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, profileId));
    console.log('Tourist profile deleted:', profileId);
  } catch (error) {
    console.error('Error deleting tourist profile:', error);
    throw error;
  }
};

/**
 * Get verified tourist profiles only
 */
export const getVerifiedTouristProfiles = async (): Promise<TouristProfile[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME), 
      where('verified', '==', true),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    const profiles: TouristProfile[] = [];
    querySnapshot.forEach((doc) => {
      profiles.push({
        id: doc.id,
        ...doc.data(),
      } as TouristProfile);
    });
    
    return profiles;
  } catch (error) {
    console.error('Error getting verified tourist profiles:', error);
    throw error;
  }
};

/**
 * Search tourist profiles by name or nationality
 */
export const searchTouristProfiles = async (searchTerm: string): Promise<TouristProfile[]> => {
  try {
    // Note: Firestore doesn't support full-text search natively
    // This is a basic implementation - for production, consider using Algolia or similar
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const profiles: TouristProfile[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as TouristProfile;
      const fullName = data.fullName.toLowerCase();
      const nationality = data.nationality.toLowerCase();
      const search = searchTerm.toLowerCase();
      
      if (fullName.includes(search) || nationality.includes(search)) {
        profiles.push({
          id: doc.id,
          ...data,
        });
      }
    });
    
    return profiles;
  } catch (error) {
    console.error('Error searching tourist profiles:', error);
    throw error;
  }
};
