
import React from 'react';
import { ViewState, User } from '../types';

interface HeaderProps {
  currentView: ViewState;
  onBack: () => void;
  onLogout: () => void;
  onNavigate: (view: ViewState) => void;
  user: User | null;
}

const Header: React.FC<HeaderProps> = ({ currentView, onBack, onLogout, onNavigate, user }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-blue-50 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {currentView !== 'LOGIN' && currentView !== 'DASHBOARD' && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-blue-50 rounded-full text-blue-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('DASHBOARD')}>
            <div className="w-10 h-10 flex items-center justify-center">
              <img 
                src="https://raw.githubusercontent.com/misterbangla/assets/main/logo.png" 
                alt="Edit Bari Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="bg-brand-gradient w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold">EB</div>';
                }}
              />
            </div>
            <div className="hidden xs:block">
              <h1 className="text-lg font-black text-gray-900 leading-tight tracking-tighter uppercase">Edit Bari</h1>
              <p className="text-[8px] text-blue-600 font-black uppercase tracking-widest -mt-1">Creative Studio</p>
            </div>
          </div>
        </div>
        
        {user && currentView !== 'LOGIN' && (
          <div className="flex items-center gap-2 relative">
             <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border-2 border-white shadow-md hover:shadow-lg transition-all overflow-hidden neon-border"
             >
                {user.profilePic ? (
                  <img 
                    src={user.profilePic} 
                    alt="Profile" 
                    className="w-full h-full object-cover" 
                    loading="lazy"
                  />
                ) : (
                  <span className="text-blue-600 text-xs font-black uppercase">{user.name[0]}</span>
                )}
             </button>

             {menuOpen && (
               <>
                 <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)}></div>
                 <div className="absolute right-0 top-12 w-56 bg-white rounded-3xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in duration-200">
                    <div className="px-5 py-4 border-b border-gray-50 bg-blue-50/30 rounded-t-3xl">
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Signed in as</p>
                        <p className="text-sm font-black truncate text-gray-900">{user.name}</p>
                    </div>
                    <div className="p-2 space-y-1">
                      <button onClick={() => { onNavigate('PROFILE'); setMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-2xl transition-all flex items-center gap-3">
                        <span className="text-lg">👤</span> প্রোফাইল
                      </button>
                      <button onClick={() => { onNavigate('HISTORY'); setMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-2xl transition-all flex items-center gap-3">
                        <span className="text-lg">📜</span> অর্ডার হিস্টোরি
                      </button>
                      <button onClick={() => { onNavigate('CHANGE_PASSWORD'); setMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-2xl transition-all flex items-center gap-3">
                        <span className="text-lg">🔐</span> পাসওয়ার্ড পরিবর্তন
                      </button>
                      <hr className="my-2 border-gray-50" />
                      <button onClick={() => { onLogout(); setMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-2xl transition-all flex items-center gap-3">
                        <span className="text-lg">🚪</span> লগআউট
                      </button>
                    </div>
                 </div>
               </>
             )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
