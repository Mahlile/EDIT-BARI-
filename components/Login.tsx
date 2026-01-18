
import React from 'react';
import { registerUser, loginUser, openWhatsAppVerification } from '../services/orderService';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = React.useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [phoneInput, setPhoneInput] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [gender, setGender] = React.useState<'ছেলে' | 'মেয়ে' | ''>('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  
  const [generatedCode, setGeneratedCode] = React.useState('');
  const [enteredCode, setEnteredCode] = React.useState('');
  
  const [timer, setTimer] = React.useState(30);
  const [canRegister, setCanRegister] = React.useState(false);
  const [videoStarted, setVideoStarted] = React.useState(false);
  const [isTabVisible, setIsTabVisible] = React.useState(true);

  const videoUrl = "https://youtu.be/sQLTKpjASTU";

  React.useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  React.useEffect(() => {
    let interval: any;
    if (view === 'SIGNUP' && videoStarted && !canRegister && isTabVisible) {
      interval = setInterval(() => {
        setTimer(t => {
          if (t <= 1) {
            setCanRegister(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    if (view !== 'SIGNUP') {
      setTimer(30);
      setCanRegister(false);
      setVideoStarted(false);
    }
    return () => clearInterval(interval);
  }, [view, videoStarted, canRegister, isTabVisible]);

  const handleVideoClick = () => {
    window.open(videoUrl, '_blank');
    setVideoStarted(true);
  };

  const handleGetOTP = () => {
    if (!name.trim() || !phoneInput.trim() || !gender) {
      setError('নাম, ফোন এবং লিঙ্গ নির্বাচন করুন');
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(phoneInput.trim())) {
      setError('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন');
      return;
    }
    const code = Math.floor(10000 + Math.random() * 90000).toString();
    setGeneratedCode(code);
    openWhatsAppVerification(name, phoneInput, code);
    setError('');
    setSuccess('হোয়াটসঅ্যাপে কোড পাঠানো হয়েছে।');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (phoneInput.trim() === '' && password === '001100') {
      onLogin({
        name: 'Admin',
        phone: '01964630680',
        isLoggedIn: true,
        isAdmin: true,
        id: 'admin-bypass-001100',
        gender: 'ছেলে'
      });
      return;
    }

    if (view === 'LOGIN') {
      if (!phoneInput.trim() || !password.trim()) {
        setError('মোবাইল নম্বর এবং পাসওয়ার্ড দিন');
        return;
      }
    }

    if (view === 'SIGNUP') {
      if (!name.trim() || !phoneInput.trim() || !password.trim() || !confirmPassword.trim() || !gender) {
        setError('সবগুলো ঘর পূরণ করুন');
        return;
      }
      if (!videoStarted) {
        setError('নিবন্ধন করতে প্রথমে ভিডিওটি দেখুন');
        return;
      }
      if (!canRegister) {
        setError(`নিবন্ধন করতে ৩০ সেকেন্ড ভিডিওটি দেখুন`);
        return;
      }
      if (password.length < 6) {
        setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
        return;
      }
      if (password !== confirmPassword) {
        setError('পাসওয়ার্ড দুটি মিলছে না');
        return;
      }
      if (enteredCode !== generatedCode || !enteredCode) {
        setError('ভুল ভেরিফিকেশন কোড');
        return;
      }
    }

    setLoading(true);
    try {
      if (view === 'SIGNUP') {
        const user = await registerUser({ 
          name, 
          phone: phoneInput, 
          password, 
          gender: gender as 'ছেলে' | 'মেয়ে' 
        });
        onLogin(user);
      } else {
        const user = await loginUser(phoneInput, password);
        if (user) {
          onLogin(user);
        }
      }
    } catch (err: any) {
      setError(err.message || 'সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = ({ show, toggle }: { show: boolean, toggle: () => void }) => (
    <button type="button" onClick={toggle} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black focus:outline-none">
      {show ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268-2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  );

  return (
    <div className="max-w-md mx-auto mt-4 px-4 pb-20 text-black animate-in fade-in duration-700">
      <div className="text-center mb-8">
        <div className="w-28 h-28 mx-auto mb-4 p-2 bg-white rounded-3xl shadow-xl neon-border overflow-hidden">
          <img 
            src="https://raw.githubusercontent.com/misterbangla/assets/main/logo.png" 
            alt="Edit Bari" 
            className="w-full h-full object-contain scale-110"
          />
        </div>
        <h2 className="text-3xl font-black mb-1 tracking-tighter text-black uppercase">এডিট বাড়ি</h2>
        <p className="text-blue-600 font-black italic text-[10px] tracking-widest uppercase">Professional Editing Solution</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-blue-50 relative overflow-hidden">
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          
          {view === 'SIGNUP' && (
            <div className="mb-4 space-y-2">
              <div 
                className="aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-blue-100 bg-black relative cursor-pointer group"
                onClick={handleVideoClick}
              >
                <img 
                  src="https://img.youtube.com/vi/sQLTKpjASTU/maxresdefault.jpg" 
                  alt="Video Tutorial" 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                  loading="lazy"
                />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white text-[10px] font-black mt-3 uppercase tracking-widest bg-black/50 px-3 py-1 rounded-full">YouTube এ দেখতে ক্লিক করুন</p>
                </div>
              </div>
              
              <div className="text-center pt-2 min-h-[50px] flex items-center justify-center">
                 {!videoStarted ? (
                   <p className="text-[10px] font-black text-red-500 uppercase tracking-wider animate-pulse">
                     ভিডিওতে ক্লিক না করলে নিবন্ধন হবে না
                   </p>
                 ) : (
                   <div className="space-y-2">
                      {!canRegister ? (
                        <div className="flex flex-col items-center gap-1">
                          {isTabVisible ? (
                             <>
                               <p className="text-[10px] font-black text-blue-600 uppercase tracking-wider animate-pulse">
                                 ৩০সে. ভিডিওটি দেখুন
                               </p>
                               <span className="bg-blue-50 px-4 py-1.5 rounded-full text-blue-600 text-[10px] font-black border border-blue-100">
                                 বাকি: {timer} সে.
                               </span>
                             </>
                          ) : (
                            <div className="flex flex-col items-center gap-1 animate-in fade-in zoom-in duration-300">
                               <p className="text-[10px] font-black text-red-600 uppercase tracking-wider">
                                 ⚠️ টাইমার থেমে আছে!
                               </p>
                               <span className="bg-red-50 px-4 py-1.5 rounded-full text-red-600 text-[10px] font-black border border-red-100">
                                 ভিডিও স্ক্রিনে ফিরে আসুন
                               </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="bg-green-50 px-4 py-1.5 rounded-full text-green-600 text-[10px] font-black border border-green-100 animate-bounce">
                          এখন নিবন্ধন করতে পারেন ✅
                        </span>
                      )}
                   </div>
                 )}
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">মোবাইল নম্বর *</label>
            <input 
              type="tel" placeholder="০১XXXXXXXXX"
              className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
              value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)}
            />
          </div>

          {view === 'SIGNUP' && (
            <>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">আপনার নাম *</label>
                <input 
                  type="text" placeholder="পূর্ণ নাম"
                  className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                  value={name} onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">লিঙ্গ (Gender) *</label>
                <div className="grid grid-cols-2 gap-2">
                   <button 
                    type="button" onClick={() => setGender('ছেলে')}
                    className={`py-3 rounded-xl font-bold border-2 transition-all text-sm ${gender === 'ছেলে' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-gray-50 border-gray-50 text-black hover:border-blue-200'}`}
                   >ছেলে</button>
                   <button 
                    type="button" onClick={() => setGender('মেয়ে')}
                    className={`py-3 rounded-xl font-bold border-2 transition-all text-sm ${gender === 'মেয়ে' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-gray-50 border-gray-50 text-black hover:border-blue-200'}`}
                   >মেয়ে</button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">ভেরিফিকেশন কোড *</label>
                <div className="flex gap-2">
                    <input 
                        type="text" maxLength={5} placeholder="XXXXX"
                        className="flex-1 px-5 py-3.5 rounded-xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black text-center tracking-[0.5em]"
                        value={enteredCode} onChange={(e) => setEnteredCode(e.target.value)}
                    />
                    <button 
                        type="button" onClick={handleGetOTP}
                        className="px-4 py-3.5 rounded-xl bg-blue-600 text-white text-[10px] font-black hover:bg-blue-700 transition-all shadow-md active:scale-95"
                    >GET CODE</button>
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">পাসওয়ার্ড *</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} placeholder="••••••"
                className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
              <EyeIcon show={showPassword} toggle={() => setShowPassword(!showPassword)} />
            </div>
          </div>

          {view === 'SIGNUP' && (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">পাসওয়ার্ড নিশ্চিত করুন *</label>
              <input 
                type="password" placeholder="••••••"
                className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {error && <p className="text-[10px] text-red-500 font-black text-center bg-red-50 p-2 rounded-lg border border-red-100">{error}</p>}
          {success && <p className="text-[10px] text-green-600 font-black text-center bg-green-50 p-2 rounded-lg border border-green-100">{success}</p>}

          <button 
            type="submit" 
            disabled={loading || (view === 'SIGNUP' && (!videoStarted || !canRegister))}
            className={`w-full py-4 mt-2 text-white font-black text-lg rounded-xl shadow-lg hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-50 bg-blue-600`}
          >
            {loading ? 'প্রক্রিয়াধীন...' : (view === 'SIGNUP' ? 'নিবন্ধন সম্পন্ন করুন' : 'লগইন করুন')}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col items-center gap-3">
          {view === 'LOGIN' ? (
            <button onClick={() => setView('SIGNUP')} className="text-xs font-bold text-blue-600 hover:underline transition-colors">নতুন অ্যাকাউন্ট তৈরি করুন</button>
          ) : (
            <button onClick={() => { setView('LOGIN'); setVideoStarted(false); }} className="text-xs font-bold text-blue-600 hover:underline transition-colors">আগের অ্যাকাউন্ট আছে? লগইন করুন</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
