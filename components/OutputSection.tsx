
import React from 'react';
import { GeneratedContent } from '../types';

interface OutputSectionProps {
  content: GeneratedContent;
}

const OutputSection: React.FC<OutputSectionProps> = ({ content }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const Card: React.FC<{ title: string; body: string; type: string }> = ({ title, body, type }) => (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-orange-100 group relative">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-orange-700 flex items-center gap-2">
          {title}
        </h3>
        <button
          onClick={() => copyToClipboard(body, type)}
          className="p-2 hover:bg-orange-50 rounded-lg transition-colors text-orange-400 hover:text-orange-600"
          title="Copy"
        >
          {copied === type ? (
            <span className="text-xs font-bold text-green-500">Copied!</span>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 012-2v-8a2 2 0 01-2-2h-8a2 2 0 01-2 2v8a2 2 0 012 2z" />
            </svg>
          )}
        </button>
      </div>
      <div className="whitespace-pre-line text-gray-800 leading-relaxed font-medium text-lg">
        {body}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-orange-100"></div>
        <span className="text-orange-400 font-bold text-sm tracking-widest uppercase">আপনার জন্য তৈরি</span>
        <div className="h-px flex-1 bg-orange-100"></div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card title="🎶 গান/লিরিক্স (Lyrics)" body={content.lyrics} type="lyrics" />
        <Card title="📱 সোশ্যাল মিডিয়া ক্যাপশন (Caption)" body={content.caption} type="caption" />
        <Card title="💌 শুভেচ্ছা বার্তা (Wishes)" body={content.wishes} type="wishes" />
      </div>

      <div className="text-center pb-8">
        <p className="text-gray-400 text-sm italic">"শব্দের বাঁধনে প্রিয়জনের মুখে ফুটুক হাসির ঝিলিক"</p>
      </div>
    </div>
  );
};

export default OutputSection;
