
import React from 'react';
import { User, ViewState } from '../types';
import { createOrder, openWhatsApp, checkPhotoEditLimit } from '../services/orderService';

interface FileUploaderProps {
  type: ViewState;
  user: User;
  onSuccess: () => void;
}

const SERVICE_MAP: Record<string, string[]> = {
  'SONG_CUSTOMIZATION': [
    'মনোমুগ্ধকর লিরিক্স রাইটিং (Lyrics Writing)', 
    'প্রফেশনাল ভয়েস টিউনিং (Voice Tuning)', 
    'ফুল মিউজিক প্রোডাকশন (Full Production)', 
    'মিক্সিং এবং মাস্টারিং (Mixing & Mastering)',
    'পার্সোনালাইজড মেসেজ (Personalized Message)',
    'হাই-কোয়ালিটি অডিও এক্সপোর্ট (HQ Audio Export)'
  ],
  'VIDEO_EDITING': ['YouTube Video', 'TikTok/Reels', 'Facebook Ad', 'Cinematic Edit', 'Short Film'],
  'PHOTO_EDITING': ['Background Remove', 'Color Correction', 'Object Removal', 'Portrait Retouch', 'Logo Design', 'Thumbnail Creation'],
  'OTHER_SERVICES': ['Digital Marketing', 'Content Writing', 'Account Setup', 'Graphic Design']
};

const TITLE_MAP: Record<string, string> = {
  'SONG_CUSTOMIZATION': 'Song Customization',
  'VIDEO_EDITING': 'Video Editing',
  'PHOTO_EDITING': 'Photo Editing',
  'OTHER_SERVICES': 'Other Services'
};

const ICON_MAP: Record<string, string> = {
  'SONG_CUSTOMIZATION': '🎤',
  'VIDEO_EDITING': '🎬',
  'PHOTO_EDITING': '🖼️',
  'OTHER_SERVICES': '⚙️'
};

const FileUploader: React.FC<FileUploaderProps> = ({ type, user, onSuccess }) => {
  const [phone, setPhone] = React.useState(user.phone);
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([]);
  const [details, setDetails] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');
  const [screenshot, setScreenshot] = React.useState<string | null>(null);
  const [photoEditCount, setPhotoEditCount] = React.useState(0);
  const [checkingLimit, setCheckingLimit] = React.useState(type === 'PHOTO_EDITING');
  const [imageFile, setImageFile] = React.useState<File | null>(null);

  const options = SERVICE_MAP[type] || [];
  const title = TITLE_MAP[type] || 'Editing Service';
  const icon = ICON_MAP[type] || '✨';
  const isPhotoEdit = type === 'PHOTO_EDITING';

  React.useEffect(() => {
    if (isPhotoEdit && user.id) {
      checkPhotoEditLimit(user.id).then(count => {
        setPhotoEditCount(count);
        setCheckingLimit(false);
      });
    }
  }, [type, user.id, isPhotoEdit]);

  const handleOptionToggle = (opt: string) => {
    setSelectedOptions(prev => 
      prev.includes(opt) ? prev.filter(i => i !== opt) : [...prev, opt]
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("ছবিটি ৫ এমবি এর নিচে হতে হবে।");
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('নম্বরটি কপি হয়েছে!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedOptions.length === 0) {
      setError('অনুগ্রহ করে অন্তত একটি অপশন সিলেক্ট করুন।');
      return;
    }

    if (!phone.trim()) {
      setError('ফোন নম্বর প্রদান করা বাধ্যতামূলক।');
      return;
    }

    if (isPhotoEdit && photoEditCount >= 2) {
      setError('দুঃখিত, আজ আপনার ফ্রিতে ফটো এডিট করার সীমা শেষ হয়েছে। ২৪ ঘণ্টা পর আবার চেষ্টা করুন।');
      return;
    }

    setSubmitting(true);

    try {
      if (!user.id) throw new Error("User ID missing");

      // 1. Save order to Firestore
      const orderId = await createOrder({
        userName: user.name,
        userPhone: phone,
        userGender: user.gender || 'N/A',
        userId: user.id,
        type: title,
        serviceOptions: selectedOptions,
        details: details,
        screenshot: screenshot || undefined
      });

      // 2. Prepare WhatsApp / Native Sharing
      const serviceText = selectedOptions.join(', ');
      const dateStr = new Date().toLocaleString('bn-BD');
      const shareText = `নতুন অর্ডারের তথ্য:
অর্ডার আইডি: #${orderId.slice(0, 8)}
নাম: ${user.name}
মোবাইল: ${phone}
সার্ভিস: ${title} (${serviceText})
তারিখ: ${dateStr}
বিস্তারিত: ${details || 'নেই'}

অর্ডারটি "এডিট বাড়ি" অ্যাপ থেকে করা হয়েছে।`;

      // 3. Try Native Sharing (Best for mobile, allows sending image + text to WhatsApp)
      if (navigator.share && imageFile && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
        try {
          await navigator.share({
            files: [imageFile],
            title: 'নতুন অর্ডার - এডিট বাড়ি',
            text: shareText,
          });
        } catch (shareErr) {
          // If native share fails or user cancels, fallback to simple WhatsApp link
          openWhatsApp(title, { ...user, phone }, selectedOptions, details, orderId);
        }
      } else {
        // Fallback for PC or browsers without file sharing support
        alert('আপনার অর্ডারটি সিস্টেমে জমা হয়েছে। এখন হোয়াটসঅ্যাপ ওপেন হবে, সেখানে অনুগ্রহ করে আপনার ছবিটি ম্যানুয়ালি সিলেক্ট করে পাঠিয়ে দিন।');
        openWhatsApp(title, { ...user, phone }, selectedOptions, details, orderId);
      }
      
      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError('অর্ডার দিতে সমস্যা হচ্ছে। অনুগ্রহ করে ইন্টারনেট কানেকশন চেক করে আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  const limitReached = isPhotoEdit && photoEditCount >= 2;

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl p-6 md:p-12 border border-blue-50 max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-4 duration-500 text-black neon-border">
      <div className="mb-10 text-center">
        <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center text-4xl shadow-inner mx-auto mb-6 border-4 border-white transform hover:rotate-6 transition-transform">
          {icon}
        </div>
        <h3 className="text-3xl font-black text-black leading-tight uppercase tracking-tight">
          {title}
        </h3>
        {isPhotoEdit ? (
          <div className="mt-4 flex flex-col items-center">
            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${limitReached ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-600 border-green-200'}`}>
              {checkingLimit ? 'চেক করা হচ্ছে...' : `আজকের ফ্রি সার্ভিস: ${photoEditCount}/২`}
            </span>
            {limitReached && <p className="text-red-500 text-[10px] font-bold mt-2 animate-pulse">আপনার আজকের সীমা অতিক্রম করেছেন</p>}
          </div>
        ) : (
          <p className="text-sm text-gray-500 mt-2 font-medium italic">প্রফেশনাল সার্ভিস এবং দ্রুত ডেলিভারি।</p>
        )}
      </div>

      <div className="space-y-4 mb-10">
        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">সেবা নির্বাচন করুন *</h4>
        <div className="flex flex-wrap gap-3">
          {options.map(opt => (
            <button 
              key={opt}
              type="button"
              disabled={limitReached}
              onClick={() => handleOptionToggle(opt)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all border-2 text-left ${selectedOptions.includes(opt) ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-gray-50 border-gray-100 text-black hover:border-blue-200 disabled:opacity-30'}`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selectedOptions.includes(opt) ? 'border-white' : 'border-gray-300'}`}>
                  {selectedOptions.includes(opt) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </span>
                {opt}
              </div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1">
          <label className="text-xs font-black text-black uppercase tracking-widest ml-1">আপনার ফোন নম্বর *</label>
          <input 
            type="tel" required placeholder="০১XXXXXXXXX"
            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-black shadow-sm"
            value={phone} onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-black text-black uppercase tracking-widest ml-1">বিস্তারিত (Details)</label>
          <textarea 
            placeholder="আপনার কাজ সম্পর্কে বিস্তারিত লিখুন..."
            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-black min-h-[100px] shadow-sm"
            value={details} onChange={(e) => setDetails(e.target.value)}
          />
        </div>

        {!isPhotoEdit && (
          <div className="bg-blue-50/50 rounded-[2rem] p-6 border-2 border-blue-100 space-y-4 shadow-inner">
            <h4 className="text-sm font-black text-blue-800 text-center uppercase tracking-tight">পেমেন্ট ইনফরমেশন 💳</h4>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 w-full text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">বিকাশ/নগদ নম্বর (Send Money)</p>
                <p 
                  className="text-2xl font-black text-black cursor-pointer select-all active:scale-95 transition-transform neon-text-glow"
                  onClick={() => handleCopy("01964630680")}
                >
                  01964630680
                </p>
                <p className="text-[10px] text-blue-400 mt-1 font-bold italic">ট্যাপ করলে নম্বর কপি হবে</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-black text-black uppercase tracking-widest ml-1">
            {screenshot ? 'সিলেক্ট করা ছবি' : (!isPhotoEdit ? 'পেমেন্ট স্ক্রিনশট / ফটো আপলোড *' : 'রেফারেন্স ফটো (ঐচ্ছিক)')}
          </label>
          <div className="relative group">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              className="hidden" 
              id="ss-upload" 
            />
            <label 
              htmlFor="ss-upload"
              className="w-full h-48 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 hover:border-blue-400 cursor-pointer transition-all overflow-hidden shadow-inner"
            >
              {screenshot ? (
                <img src={screenshot} alt="Preview" className="w-full h-full object-contain animate-in fade-in duration-300 p-2" />
              ) : (
                <>
                  <span className="text-4xl mb-2">📸</span>
                  <span className="text-[10px] font-black text-gray-400 mt-1 uppercase tracking-widest">Tap to Select Photo</span>
                  <p className="text-[8px] text-gray-300 font-bold mt-1">Image size max 5MB</p>
                </>
              )}
            </label>
            {screenshot && (
               <button 
                type="button" 
                onClick={() => { setScreenshot(null); setImageFile(null); }}
                className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white hover:scale-110 transition-transform"
               >×</button>
            )}
          </div>
        </div>

        {error && <p className="text-[10px] font-black text-red-500 text-center bg-red-50 p-3 rounded-xl border border-red-100 shadow-sm">{error}</p>}

        <button 
          type="submit" 
          disabled={submitting || limitReached}
          className={`w-full py-5 rounded-2xl font-black text-lg text-white shadow-xl transition-all ${limitReached ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:scale-[1.01] active:scale-95 disabled:opacity-50'}`}
        >
          {submitting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>অপেক্ষা করুন...</span>
            </div>
          ) : (
            'অর্ডার সাবমিট ও শেয়ার করুন 🚀'
          )}
        </button>
      </form>
      
      <p className="text-[9px] text-gray-400 text-center mt-6 font-bold leading-tight">
        সাবমিট করার পর আপনার ফোনের শেয়ারিং অপশন ওপেন হবে। <br/> সেখান থেকে হোয়াটসঅ্যাপ সিলেক্ট করে সরাসরি আমাদের মেসেজ পাঠান।
      </p>
    </div>
  );
};

export default FileUploader;
