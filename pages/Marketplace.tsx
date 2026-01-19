
import React, { useState } from 'react';
import { MOCK_ACCOUNTS, GAMES } from '../constants';
import { GamingAccount } from '../types';
import { Link } from 'react-router-dom';
import { Tag, User, Clock, ChevronRight } from 'lucide-react';

const Marketplace = () => {
  const [selectedGame, setSelectedGame] = useState('All');
  const [accounts] = useState<GamingAccount[]>(MOCK_ACCOUNTS);

  const filteredAccounts = selectedGame === 'All' 
    ? accounts 
    : accounts.filter(acc => acc.game === selectedGame);

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="space-y-4">
        <h1 className="text-4xl font-extrabold heading-font text-white tracking-tight">Marketplace</h1>
        <p className="text-gray-400 max-w-2xl">Find verified gaming accounts with rare skins, high ranks, and exclusive items from trusted sellers.</p>
      </header>

      {/* Game Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-4 no-scrollbar">
        <button 
          onClick={() => setSelectedGame('All')}
          className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-all ${
            selectedGame === 'All' 
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
            : 'bg-[#161b22] text-gray-400 hover:bg-[#21262d]'
          }`}
        >
          All Games
        </button>
        {GAMES.map(game => (
          <button 
            key={game}
            onClick={() => setSelectedGame(game)}
            className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-all ${
              selectedGame === game 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
              : 'bg-[#161b22] text-gray-400 hover:bg-[#21262d]'
            }`}
          >
            {game}
          </button>
        ))}
      </div>

      {/* Listing Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAccounts.map(account => (
          <Link 
            key={account.id} 
            to={`/account/${account.id}`}
            className="group bg-[#0d1117] border border-[#30363d] rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={account.imageUrl} 
                alt={account.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {account.game}
              </div>
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-lg text-sm font-bold flex items-center">
                <Tag className="w-3 h-3 mr-1" />
                ${account.price}
              </div>
            </div>
            
            <div className="p-5 flex-grow space-y-3">
              <h3 className="font-bold text-lg text-white group-hover:text-indigo-400 transition-colors line-clamp-1">{account.title}</h3>
              <div className="flex items-center space-x-4 text-xs text-gray-400">
                <div className="flex items-center">
                  <User className="w-3 h-3 mr-1" />
                  {account.seller}
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {new Date(account.createdAt).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {account.features.slice(0, 2).map((f, i) => (
                  <span key={i} className="bg-[#161b22] text-gray-300 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider border border-[#30363d]">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="p-4 border-t border-[#30363d] flex items-center justify-between group-hover:bg-[#161b22]/50 transition-colors">
              <span className="text-indigo-400 text-sm font-bold">View Details</span>
              <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
      
      {filteredAccounts.length === 0 && (
        <div className="text-center py-20 bg-[#0d1117] rounded-3xl border border-dashed border-[#30363d]">
          <p className="text-gray-500 text-lg">No accounts found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
