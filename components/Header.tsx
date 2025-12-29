
import React, { useState, useEffect } from 'react';
import { Wallet, Bell } from 'lucide-react';

const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
      <div className="container mx-auto px-4 py-4 max-w-6xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-200">
            <Wallet className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">SmartTrack</h1>
            <p className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold mt-1">Income & Outcome</p>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-end">
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-slate-900 font-bold text-lg leading-none">{formattedDate}</p>
              <p className="text-slate-400 text-sm font-medium mt-1">{formattedTime}</p>
            </div>
            <div className="h-10 w-[1px] bg-slate-100 mx-2"></div>
            <button className="bg-slate-50 p-2.5 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
              <Bell size={22} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
