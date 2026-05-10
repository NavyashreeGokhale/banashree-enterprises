import React from 'react';
import { User } from 'firebase/auth';
import { logout } from '../firebase';
import { Hammer, LayoutDashboard, Package, ShoppingCart, Image as ImageIcon, MessageSquare, LogIn, LogOut, Menu, X, Home as HomeIcon, Info, Wrench, Phone, Globe } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  isAdmin: boolean;
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Layout({ children, user, isAdmin, currentView, onViewChange }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, public: true },
    { id: 'about', label: 'About', icon: Info, public: true },
    { id: 'services', label: 'Services', icon: Wrench, public: true },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon, public: true },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare, public: true },
    { id: 'contact', label: 'Contact', icon: Phone, public: true },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, admin: true },
    { id: 'inventory', label: 'Inventory', icon: Package, admin: true },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, admin: true },
  ];

  const filteredNav = navItems.filter(item => item.public || (item.admin && isAdmin));

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-stone-950 text-stone-50 border-b border-stone-800 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onViewChange('home')}>
              <div className="bg-white p-1 rounded-none group-hover:scale-105 transition-transform overflow-hidden w-12 h-12 flex items-center justify-center">
                <img 
                  src="/logo.webp" 
                  alt="BE Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="bg-orange-500 p-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-stone-950"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"></path><path d="M17.64 15 22 10.64"></path><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.35 5.35a2.46 2.46 0 0 1-.75 1.84L5.26 13.5"></path><path d="M14.5 16h3"></path><path d="M14 19h5"></path></svg></div>';
                  }}
                />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tighter uppercase leading-none">Banashree</h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold">Fabrications & Engineering</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-8">
              {filteredNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all hover:text-orange-500 ${
                    currentView === item.id ? 'text-orange-500' : 'text-stone-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-6 w-px bg-stone-800 mx-2" />
              {/* {user ? (
                <button
                  onClick={() => logout()}
                  className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-stone-400 hover:text-red-500 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              ) : (
                // <button
                //   onClick={() => onViewChange('auth')}
                //   className="bg-orange-500 text-stone-950 px-4 py-2 text-xs font-black uppercase tracking-widest hover:bg-white transition-colors"
                // >
                //   Admin Login
                // </button>
              )} */}
            </nav>

            {/* Mobile Menu Button */}
            <div className="xl:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-none text-stone-400 hover:text-white hover:bg-stone-900"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-50 bg-stone-950 pt-20 xl:hidden"
            >
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 text-stone-400"
              >
                <X className="h-8 w-8" />
              </button>
              <div className="px-8 space-y-6">
                {filteredNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center gap-4 text-2xl font-black uppercase tracking-tighter w-full text-left ${
                      currentView === item.id ? 'text-orange-500' : 'text-stone-400'
                    }`}
                  >
                    <item.icon className="h-6 w-6" />
                    {item.label}
                  </button>
                ))}
                {<div className="pt-8 border-t border-stone-800">
                  {user && (
                     <button
                           onClick={() => {
                             logout();
                            setIsMenuOpen(false);
                   }}
                   className="flex items-center gap-4 text-2xl font-black uppercase tracking-tighter text-red-500 w-full text-left"
                 >
                    <LogOut className="h-6 w-6" />
                  Logout
                 </button>
  )}
                </div>/* <div className="pt-8 border-t border-stone-800">
                  {user ? (
                    <button
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-4 text-2xl font-black uppercase tracking-tighter text-red-500 w-full text-left"
                    >
                      <LogOut className="h-6 w-6" />
                      Logout
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        onViewChange('auth');
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-4 text-2xl font-black uppercase tracking-tighter text-orange-500 w-full text-left"
                    >
                      <LogIn className="h-6 w-6" />
                      Admin Login
                    </button>
                  )}
                </div> */}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full">
        <motion.div
          key={currentView}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={currentView === 'home' ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-20 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-stone-50">
                <div className="bg-orange-500 p-1.5">
                  <Hammer className="h-5 w-5 text-stone-950" />
                </div>
                <span className="text-xl font-black tracking-tighter uppercase">Banashree</span>
              </div>
              <p className="text-sm leading-relaxed font-medium">
                High-quality fabrication and engineering works for residential, commercial, and industrial clients. Known for durability, precision, and customized solutions.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-8 h-8 bg-stone-900 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <span className="text-[10px] font-black">FB</span>
                </div>
                <div className="w-8 h-8 bg-stone-900 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <span className="text-[10px] font-black">IG</span>
                </div>
                <div className="w-8 h-8 bg-stone-900 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <span className="text-[10px] font-black">TW</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-stone-50 font-black uppercase tracking-widest text-xs mb-8">Quick Links</h3>
              <ul className="space-y-4 text-sm font-bold">
                <li><button onClick={() => onViewChange('home')} className="hover:text-orange-500 transition-colors">Home</button></li>
                <li><button onClick={() => onViewChange('about')} className="hover:text-orange-500 transition-colors">About Us</button></li>
                <li><button onClick={() => onViewChange('services')} className="hover:text-orange-500 transition-colors">Services</button></li>
                <li><button onClick={() => onViewChange('gallery')} className="hover:text-orange-500 transition-colors">Portfolio</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-stone-50 font-black uppercase tracking-widest text-xs mb-8">Contact Info</h3>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-orange-500 shrink-0" />
                  <span>Ranebennur, Haveri District,<br />Karnataka, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                  <span>7019785008 | 9353749873</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                  <span>ebanashreesite@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-orange-500 shrink-0" />
                  <span>www.ebanashreesite.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-stone-50 font-black uppercase tracking-widest text-xs mb-8">Newsletter</h3>
              <p className="text-xs mb-4 font-medium">Subscribe for latest project updates.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-stone-900 border-none px-4 py-2 text-xs w-full focus:ring-1 focus:ring-orange-500 outline-none"
                />
                <button className="bg-orange-500 text-stone-950 px-4 py-2 text-xs font-black uppercase tracking-widest hover:bg-white transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-black tracking-[0.2em]">
            <p>&copy; {new Date().getFullYear()} Banashree Enterprises. All rights reserved.</p>
            <p>Designed for Strength & Durability</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MapPin({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function Mail({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
