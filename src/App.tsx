/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { About } from './components/About';
import { Services } from './components/Services';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { Orders } from './components/Orders';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Auth } from './components/Auth';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // Default view for public

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      
      // Automatically redirect away from auth page if already logged in
      if (user && currentView === 'auth') {
        const isAdminUser = user.email?.toLowerCase() === 'navyashreegokhale@gmail.com';
        setCurrentView(isAdminUser ? 'dashboard' : 'home');
      }
    });
    return () => unsubscribe();
  }, [currentView]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-stone-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-stone-800"></div>
      </div>
    );
  }

  const isAdmin = user?.email?.toLowerCase() === 'navyashreegokhale@gmail.com';

  const handleViewChange = (view) => {
    setCurrentView(view);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onViewChange={handleViewChange} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      case 'dashboard':
        return isAdmin ? <Dashboard /> : <Home onViewChange={handleViewChange} />;
      case 'inventory':
        return isAdmin ? <Inventory /> : <Home onViewChange={handleViewChange} />;
      case 'orders':
        return isAdmin ? <Orders /> : <Home onViewChange={handleViewChange} />;
      case 'gallery':
        return <Gallery />;
      case 'reviews':
        return <Reviews />;
      case 'auth':
        return <Auth onAuthSuccess={() => handleViewChange(isAdmin ? 'dashboard' : 'home')} />;
      default:
        return <Home onViewChange={handleViewChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <Layout 
        user={user} 
        isAdmin={isAdmin} 
        currentView={currentView} 
        onViewChange={handleViewChange}
      >
        {renderView()}
      </Layout>
      <Toaster />
    </div>
  );
}
