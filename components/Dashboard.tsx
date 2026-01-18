
import React from 'react';
import { ViewState, User } from '../types';

interface DashboardProps {
  user: User;
  onSelectService: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onSelectService }) => {
  const serviceCategories = [
    {
      id: 'SONG_CUSTOMIZATION' as ViewState,
      title: 'Song Customization',
      desc: 'গানের লিরিক্স, ভয়েস টিউনিং এবং মিউজিক মিক্সিং।',
      icon: '🎤',
      color: 'bg-indigo-500'
    },
    {
      id: 'VIDEO_EDITING' as ViewState,
      title: 'Video Editing',
      desc: 'YouTube, TikTok, Reels এবং শর্ট ফিল্ম এডিটিং।',
      icon: '🎬',
      color: 'bg-blue-600'
    },
    {
      id: 'PHOTO_EDITING' as ViewState,
      title: 'Photo Editing',
      desc: 'রিটাচ, ব্যাকগ্রাউন্ড রিমুভ, লোগো ডিজাইন ও থাম্বনেইল তৈরি।',
      icon: '🖼️',
      color: 'bg-cyan-500'
    },
    {
      id: 'OTHER_SERVICES' as ViewState,
      title: 'Other Services',
      desc: 'ডিজিটাল মার্কেটিং, কনটেন্ট রাইটিং ও অ্যাকাউন্ট সেটআপ।',
      icon: '⚙️',
      color: 'bg-slate-700'
    },
    {
      id: 'LYRICS_GENERATOR' as ViewState,
      title: 'AI Lyrics Generator',
      desc: 'মুহূর্তেই এআই দিয়ে লিরিক্স ও ক্যাপশন তৈরি করুন।',
      icon: '✨',
      color: 'bg-sky-500'
    }
  ];

  const socialLinks = [
    { 
      name: 'YouTube', 
      url: 'https://youtube.com/@misterbanglaofficial?si=iWOfbg-25y6V3WOX', 
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      color: 'text-red-600'
    },
    { 
      name: 'Facebook', 
      url: 'https://www.facebook.com/profile.php?id=61585781957435', 
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'text-blue-600'
    },
    { 
      name: 'TikTok', 
      url: 'https://www.tiktok.com/@mr..bangla.studio?_r=1&_t=ZS-939r74lFwGK', 
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01V15c.01 2.51-1.33 4.93-3.62 5.92-2.29.99-5.11.75-7.14-.62-2.03-1.37-3.04-3.99-2.5-6.38.54-2.39 2.64-4.24 5.07-4.48V13.5c-1.35.13-2.48 1.25-2.71 2.6-.23 1.35.48 2.79 1.71 3.45s2.85.11 3.82-.84c.97-.95 1.22-2.51 1.05-3.82V.02z"/>
        </svg>
      ),
      color: 'text-black'
    },
    { 
      name: 'Telegram', 
      url: 'https://t.me/MisterBanglaOfficeal', 
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zM5.93 12.035c1.188-.417 3.959-1.49 8.312-3.219 2.106-.838 3.616-1.5 4.531-1.986.914-.486 1.488-.636 1.716-.636.228 0 .546.046.721.2.175.154.21.378.221.464.011.086.011.3-.011.514-.022.214-.239 1.843-.456 3.472-.217 1.629-.445 3.326-.456 3.498-.011.171-.122.383-.341.514s-.472.18-.707.129c-.235-.051-1.314-.486-2.607-1.106-1.293-.62-3.134-1.503-3.649-1.743-.515-.24-.62-.429-.62-.636 0-.207.211-.531.623-.889.412-.358 1.838-1.583 3.473-3.036.817-.726 1.487-1.326 1.487-1.383 0-.057-.103-.114-.309-.057-.206.057-2.906 1.671-5.717 3.443-.516.324-.95.531-1.487.531-.537 0-1.21-.143-2.18-.471-.97-.328-1.763-.611-1.912-.771-.149-.16-.328-.358-.328-.6 0-.242.179-.441.593-.591z"/>
        </svg>
      ),
      color: 'text-blue-400'
    }
  ];

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-500 text-black">
      <div className="bg-brand-gradient rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden neon-border">
        <div className="relative z-10">
          <h2 className="text-2xl font-black mb-1">স্বাগতম, {user.name}!</h2>
          <p className="text-blue-50 font-medium italic">আপনার এডিটিং জার্নি শুরু হোক আমাদের সাথে।</p>
          
          <div className="flex gap-4 mt-6">
            {user.isAdmin && (
              <button 
                onClick={() => onSelectService('ADMIN_DASHBOARD')}
                className="px-4 py-2 bg-white text-blue-600 rounded-xl text-[10px] font-black shadow-lg hover:bg-blue-50 transition-colors uppercase tracking-widest"
              >
                🔒 অ্যাডমিন প্যানেল
              </button>
            )}
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
          <img 
            src="https://raw.githubusercontent.com/misterbangla/assets/main/logo.png" 
            alt="" 
            className="w-48 h-48 object-contain"
          />
        </div>
      </div>

      <section>
        <h3 className="text-lg font-black text-black mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-blue-600 rounded-full shadow-sm"></span>
          আমাদের এডিটিং সার্ভিস
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((service) => (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-left hover:shadow-xl hover:border-blue-200 transition-all group relative overflow-hidden h-full"
            >
              <div className={`w-12 h-12 ${service.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h4 className="font-black text-gray-900 text-lg mb-2 leading-tight">{service.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{service.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="pt-8">
        <h3 className="text-lg font-black text-black mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-cyan-400 rounded-full shadow-sm"></span>
          সোশ্যাল মিডিয়ায় ফলো করুন
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-lg hover:border-blue-100 transition-all"
            >
              <div className={social.color}>{social.icon}</div>
              <span className="text-xs font-black text-gray-900">{social.name}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
