
import React from 'react';
import { changeUserPassword } from '../services/orderService';

const ChangePassword: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [pass, setPass] = React.useState('');
  const [confirm, setConfirm] = React.useState('');
  const [showP1, setShowP1] = React.useState(false);
  const [showP2, setShowP2] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (pass.length !== 6) {
      setError('পাসওয়ার্ড অবশ্যই ৬ অক্ষরের হতে হবে');
      return;
    }
    if (pass !== confirm) {
      setError('পাসওয়ার্ড দুটি মিলছে না');
      return;
    }

    try {
      setLoading(true);
      await changeUserPassword(pass);
      alert('পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে');
      onSuccess();
    } catch (err: any) {
      setError('পাসওয়ার্ড পরিবর্তনে সমস্যা হয়েছে। সম্ভবত আপনাকে আবার লগইন করতে হবে।');
    } finally {
      setLoading(false);
    }
  };

  const Eye = ({ show, toggle }: { show: boolean; toggle: () => void }) => (
    <button type="button" onClick={toggle} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-black focus:outline-none">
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
    <div className="max-w-md mx-auto py-12 px-4 animate-in fade-in duration-500">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 text-black">
        <h2 className="text-2xl font-black mb-8 text-center uppercase tracking-widest text-black">Change Password</h2>
        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">New Password (6 Digits)</label>
            <div className="relative">
              <input 
                type={showP1 ? "text" : "password"} required maxLength={6} placeholder="••••••"
                className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-black outline-none font-bold bg-gray-50 text-black"
                value={pass} onChange={(e) => setPass(e.target.value)}
              />
              <Eye show={showP1} toggle={() => setShowP1(!showP1)} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Confirm New Password</label>
            <div className="relative">
              <input 
                type={showP2 ? "text" : "password"} required maxLength={6} placeholder="••••••"
                className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-black outline-none font-bold bg-gray-50 text-black"
                value={confirm} onChange={(e) => setConfirm(e.target.value)}
              />
              <Eye show={showP2} toggle={() => setShowP2(!showP2)} />
            </div>
          </div>
          {error && <p className="text-xs font-black text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">{error}</p>}
          <button 
            type="submit" disabled={loading}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
          >
            {loading ? 'UPDATING...' : 'CHANGE PASSWORD'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
