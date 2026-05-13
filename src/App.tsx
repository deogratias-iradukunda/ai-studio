import React, { useEffect, useState } from 'react';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { useStore, useAppStore } from './store/useStore';
import { handleFirestoreError, OperationType } from './lib/firestoreUtils';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import RoomPage from './pages/RoomPage';
import AuthPage from './pages/AuthPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/common/Navbar';
import { LoadingScreen } from './components/common/Loading';

export default function App() {
  const { user, profile, setUser, setProfile, logout } = useStore();
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Fetch or create profile
        try {
          const profileRef = doc(db, 'users', firebaseUser.uid);
          const profileSnap = await getDoc(profileRef);
          
          if (profileSnap.exists()) {
            setProfile(profileSnap.data());
          } else {
            const newProfile = {
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || 'Learner',
              xp: 0,
              level: 1,
              streak: 0,
              isPremium: false,
              avatar: firebaseUser.photoURL || '',
              languages: ['English'],
              lastLogin: new Date().toISOString()
            };
            await setDoc(profileRef, newProfile);
            setProfile(newProfile);
          }

          // Live listener for profile updates (gamification)
          onSnapshot(profileRef, (snap) => {
            if (snap.exists()) setProfile(snap.data());
          }, (err) => {
            handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
          });

        } catch (error) {
          console.error("Auth profile error:", error);
        }
        if (currentPage === 'auth') setCurrentPage('dashboard');
      } else {
        logout();
        if (currentPage !== 'home') setCurrentPage('home');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <LoadingScreen />;

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <LandingPage onNavigate={setCurrentPage} />;
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'chat': return <ChatPage onNavigate={setCurrentPage} />;
      case 'room': return <RoomPage onNavigate={setCurrentPage} />;
      case 'auth': return <AuthPage onNavigate={setCurrentPage} />;
      case 'admin': return <AdminPage onNavigate={setCurrentPage} />;
      case 'profile': return <ProfilePage onNavigate={setCurrentPage} />;
      default: return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-orange-500 selection:text-white">
      {currentPage !== 'home' && currentPage !== 'auth' && (
        <Navbar onNavigate={setCurrentPage} current={currentPage} />
      )}
      <main className="container mx-auto px-4 py-6">
        {renderPage()}
      </main>
    </div>
  );
}
