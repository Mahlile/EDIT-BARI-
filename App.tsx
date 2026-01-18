
import React from 'react';
import Header from './components/Header';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import InputSection from './components/InputSection';
import OutputSection from './components/OutputSection';
import AdminDashboard from './components/AdminDashboard';
import FileUploader from './components/FileUploader';
import Profile from './components/Profile';
import History from './components/History';
import ChangePassword from './components/ChangePassword';
import { GeneratorInput, GeneratedContent, ViewState, User } from './types';
import { generateBengaliContent } from './services/geminiService';
import { auth } from './services/firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { getUserData } from './services/orderService';

const App: React.FC = () => {
  const [user, setUser] = React.useState<User | null>(null);
  const [currentView, setCurrentView] = React.useState<ViewState>('LOGIN');
  const [loading, setLoading] = React.useState(true);
  const [content, setContent] = React.useState<GeneratedContent | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (user?.id?.startsWith('admin-bypass')) {
        setLoading(false);
        return;
      }

      if (firebaseUser) {
        try {
          const userData = await getUserData(firebaseUser.uid);
          if (userData) {
            setUser(userData);
            if (currentView === 'LOGIN') {
              setCurrentView('DASHBOARD');
            }
          } else {
            const adminEmail = 'businessmahlile@gmail.com';
            if (firebaseUser.email?.toLowerCase() === adminEmail) {
              setUser({
                name: 'Admin',
                phone: 'Admin',
                isLoggedIn: true,
                isAdmin: true,
                id: firebaseUser.uid
              });
              setCurrentView('DASHBOARD');
            }
          }
        } catch (err) {
          console.error("Error restoring user session:", err);
        }
      } else {
        if (!user?.id?.startsWith('admin-bypass')) {
          setUser(null);
          setCurrentView('LOGIN');
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user, currentView]);

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setCurrentView('DASHBOARD');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setCurrentView('LOGIN');
      setContent(null);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const handleSelectService = (view: ViewState) => {
    setCurrentView(view);
    setContent(null);
  };

  const handleBack = () => {
    setCurrentView('DASHBOARD');
    setContent(null);
  };

  const handleGenerate = async (input: GeneratorInput) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateBengaliContent(input);
      setContent(result);
      setTimeout(() => {
        window.scrollTo({ top: 500, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError('দুঃখিত, লিরিক্স তৈরি করা সম্ভব হয়নি। আবার চেষ্টা করুন।');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && currentView === 'LOGIN') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fcfdff]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin shadow-xl"></div>
          <p className="font-black text-blue-600 text-xs uppercase tracking-widest animate-pulse">লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdff]">
      <Header 
        currentView={currentView} 
        onBack={handleBack} 
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        user={user} 
      />
      
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8">
        {currentView === 'LOGIN' && (
          <Login onLogin={handleLogin} />
        )}

        {currentView === 'DASHBOARD' && user && (
          <Dashboard user={user} onSelectService={handleSelectService} />
        )}

        {currentView === 'PROFILE' && user && (
          <Profile user={user} onUpdate={(updated) => setUser({ ...user, ...updated })} />
        )}

        {currentView === 'HISTORY' && user && (
          <History user={user} />
        )}

        {currentView === 'CHANGE_PASSWORD' && (
          <ChangePassword onSuccess={handleBack} />
        )}

        {currentView === 'ADMIN_DASHBOARD' && user?.isAdmin && (
          <AdminDashboard />
        )}

        {currentView === 'LYRICS_GENERATOR' && (
          <div className="space-y-8 py-4 animate-in fade-in duration-500 pb-20">
            <div className="text-center mb-10 text-black">
              <div className="inline-block p-4 bg-blue-100 rounded-3xl mb-4 shadow-inner">
                 <span className="text-4xl">🎵</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                AI <span className="text-blue-600">Lyrics Generator</span>
              </h2>
              <p className="text-gray-600 mt-2 font-medium italic">মুহূর্তেই তৈরি করুন চমৎকার সব বাংলা ছন্দের লিরিক্স</p>
            </div>

            <InputSection onGenerate={handleGenerate} isLoading={loading} />

            {error && (
              <div className="bg-red-50 text-red-600 p-5 rounded-3xl border border-red-100 flex items-center justify-center gap-3 animate-bounce shadow-sm">
                <span className="font-bold">{error}</span>
              </div>
            )}

            {content && !loading && (
              <OutputSection content={content} />
            )}
          </div>
        )}

        {(currentView === 'VIDEO_EDITING' || currentView === 'PHOTO_EDITING' || currentView === 'SONG_CUSTOMIZATION' || currentView === 'OTHER_SERVICES') && user && (
          <FileUploader type={currentView} user={user} onSuccess={handleBack} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-5xl mx-auto px-4 text-black">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center filter drop-shadow-md">
                <img src="https://raw.githubusercontent.com/misterbangla/assets/main/logo.png" alt="EB" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-black text-gray-900 text-lg tracking-tighter uppercase">Edit Bari</span>
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">এডিট বাড়ি স্টুডিও</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-900 text-xs font-medium">
                © {new Date().getFullYear()} এডিট বাড়ি - প্রফেশনাল এডিটিং এর ভরসা। <br/>
                সর্বস্বত্ব সংরক্ষিত।
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
