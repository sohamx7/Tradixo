
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, PlusSquare, Home, User, Gamepad2, Search } from 'lucide-react';
import Marketplace from './pages/Marketplace';
import ChatRoom from './pages/ChatRoom';
import SellAccount from './pages/SellAccount';
import AccountDetail from './pages/AccountDetail';

const Navbar = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#161b22] border-t border-[#30363d] md:top-0 md:bottom-auto md:border-b md:border-t-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="hidden md:flex items-center space-x-2">
          <Gamepad2 className="w-8 h-8 text-indigo-500" />
          <span className="heading-font text-2xl font-bold tracking-tighter text-white">Tradixo</span>
        </Link>
        
        <div className="flex items-center justify-around w-full md:w-auto md:space-x-8">
          <NavLink to="/" icon={<Home className="w-6 h-6" />} label="Market" />
          <NavLink to="/chat" icon={<MessageSquare className="w-6 h-6" />} label="Community" />
          <NavLink to="/sell" icon={<PlusSquare className="w-6 h-6" />} label="Sell" />
          <NavLink to="/profile" icon={<User className="w-6 h-6" />} label="Profile" />
        </div>
        
        <div className="hidden md:flex items-center bg-[#0d1117] px-4 py-2 rounded-full border border-[#30363d]">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search accounts..." 
            className="bg-transparent border-none focus:outline-none text-sm w-48 text-gray-200"
          />
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <Link to={to} className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 text-gray-400 hover:text-indigo-400 transition-colors px-3 py-1">
    {icon}
    <span className="text-[10px] md:text-sm font-medium">{label}</span>
  </Link>
);

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-[#0a0a0c] text-gray-200 pb-20 md:pb-0 md:pt-16">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Marketplace />} />
            <Route path="/chat" element={<ChatRoom />} />
            <Route path="/sell" element={<SellAccount />} />
            <Route path="/account/:id" element={<AccountDetail />} />
            <Route path="/profile" element={<div className="text-center py-20 text-gray-500">Profile system coming soon!</div>} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
