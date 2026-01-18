
import React from 'react';
import { User } from '../types';
import { updateUserProfile } from '../services/orderService';

interface ProfileProps {
  user: User;
  onUpdate: (updates: Partial<User>) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [name, setName] = React.useState(user.name);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024 * 2) {
      setError('ছবি অবশ্যই ২ এমবি এর নিচে হতে হবে');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      try {
        setSaving(true);
        await updateUserProfile(user.id!, { profilePic: base64String });
        onUpdate({ profilePic: base64String });
        setSuccess('প্রোফাইল পিকচার আপডেট হয়েছে');
      } catch (err) {
        setError('আপডেট ব্যর্থ হয়েছে');
      } finally {
        setSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveName = async () => {
    if (!name.trim()) return;
    try {
      setSaving(true);
      await updateUserProfile(user.id!, { name: name.trim() });
      onUpdate({ name: name.trim() });
      setSuccess('নাম আপডেট হয়েছে');
    } catch (err) {
      setError('আপডেট ব্যর্থ হয়েছে');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 text-black">
        <h2 className="text-2xl font-black mb-8 text-center uppercase tracking-widest">My Profile</h2>
        
        <div className="flex flex-col items-center gap-6 mb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-500 shadow-xl bg-orange-50 flex items-center justify-center">
              {user.profilePic ? (
                <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-black text-orange-500">{user.name[0]}</span>
              )}
            </div>
            <label className="absolute bottom-0 right-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </label>
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tap icon to change photo</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Display Name</label>
            <input 
              type="text" 
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-orange-500 outline-none font-bold text-black bg-gray-50"
              value={name} 
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
            <input 
              type="text" disabled 
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 font-bold text-gray-400 bg-gray-100 cursor-not-allowed"
              value={user.phone}
            />
          </div>

          {error && <p className="text-xs font-black text-red-500 text-center bg-red-50 p-3 rounded-xl">{error}</p>}
          {success && <p className="text-xs font-black text-green-600 text-center bg-green-50 p-3 rounded-xl">{success}</p>}

          <button 
            onClick={handleSaveName}
            disabled={saving}
            className="w-full py-5 rounded-2xl bg-black text-white font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            {saving ? 'SAVING...' : 'UPDATE PROFILE'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
