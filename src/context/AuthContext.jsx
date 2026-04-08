/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, db, doc, setDoc, getDoc } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [userProfile, setUserProfile] = useState(null);

    // Register with email and password
    const registerWithEmail = async (email, password, name, userType) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            const user = result.user;

            // Update display name
            await updateProfile(user, { displayName: name });

            // Create user profile in Firestore
            const userDocRef = doc(db, "users", user.uid);
            await setDoc(userDocRef, {
                uid: user.uid,
                name: name,
                email: user.email,
                userType: userType,
                createdAt: new Date(),
                profileCompleted: false,
                psychometricTestCompleted: false,
                resumeUploaded: false
            });

            return user;
        } catch (error) {
            console.error("Error registering with email", error);
            throw error;
        }
    };

    // Login with email and password
    const loginWithEmail = async (email, password) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            return result.user;
        } catch (error) {
            console.error("Error logging in with email", error);
            throw error;
        }
    };

    // Login with Google
    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            // Check if user exists in Firestore, if not create
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                await setDoc(userDocRef, {
                    uid: user.uid,
                    name: user.displayName,
                    email: user.email,
                    photoURL: user.photoURL,
                    createdAt: new Date(),
                    userType: 'student',
                    profileCompleted: false,
                    psychometricTestCompleted: false,
                    resumeUploaded: false
                });
            }
            return user;
        } catch (error) {
            console.error("Error logging in with Google", error);
            throw error;
        }
    };

    // Update user profile
    const updateUserProfile = async (profileData) => {
        if (!currentUser) {
            console.error('No current user found');
            return;
        }

        try {
            // Optimistic update so UI reflects immediately after save starts
            setUserProfile(prev => ({ ...prev, ...profileData }));

            const userDocRef = doc(db, "users", currentUser.uid);
            await setDoc(userDocRef, profileData, { merge: true });

            // Reload the profile to ensure we have the latest data from server
            const updatedDoc = await getDoc(userDocRef);
            if (updatedDoc.exists()) {
                setUserProfile(updatedDoc.data());
            }
        } catch (error) {
            console.error('Error updating user profile:', error);
            throw error;
        }
    };

    // Logout
    const logout = () => {
        return signOut(auth);
    };

    // Load user profile from Firestore
    const loadUserProfile = async (user) => {
        if (!user) return;

        try {
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);

            if (userDoc.exists()) {
                console.log("User profile loaded:", userDoc.data());
                setUserProfile(userDoc.data());
            } else {
                console.warn("No user profile found for UID:", user.uid);
                // Optionally create a default profile here if needed, or just set null
                setUserProfile(null);
            }
        } catch (error) {
            console.error("Error loading user profile:", error);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            try {
                setCurrentUser(user);
                if (user) {
                    await loadUserProfile(user);
                } else {
                    setUserProfile(null);
                }
            } catch (error) {
                console.error("Error loading user profile:", error);
            } finally {
                setLoading(false);
            }
        });

        // Safety timeout: If Firebase doesn't respond in 3 seconds, stop loading
        const timeout = setTimeout(() => {
            setLoading((prev) => {
                if (prev) {
                    console.warn("AuthContext: Firebase auth timed out, forcing loading=false");
                    return false;
                }
                return prev;
            });
        }, 3000);

        return () => {
            unsubscribe();
            clearTimeout(timeout);
        };
    }, []);

    const value = {
        currentUser,
        userProfile,
        registerWithEmail,
        loginWithEmail,
        loginWithGoogle,
        updateUserProfile,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
