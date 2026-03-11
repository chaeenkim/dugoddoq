'use client';

import React from 'react';
import { Compass, Plus } from 'lucide-react';

interface HeaderProps {
  onAddClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-indigo-600 p-2 text-white">
            <Compass size={24} />
          </div>
          <h1 className="text-xl font-black tracking-tight text-gray-900">
            TravelArchive
          </h1>
        </div>

        <button 
          onClick={onAddClick}
          className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-gray-800 hover:shadow-lg hover:shadow-gray-200 active:scale-95"
        >
          <Plus size={18} />
          <span>새 자료 추가</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
