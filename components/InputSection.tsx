
import React from 'react';
import { Occasion, Mood, GeneratorInput } from '../types';

interface InputSectionProps {
  onGenerate: (input: GeneratorInput) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, isLoading }) => {
  const [formData, setFormData] = React.useState<GeneratorInput>({
    name: '',
    occasion: Occasion.BIRTHDAY,
    mood: Mood.HAPPY,
    additionalInfo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onGenerate(formData);
  };

  return (
    <section className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-orange-50 border-t-4 border-t-orange-500">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">নাম (Name)</label>
            <input
              type="text"
              required
              placeholder="যাকে উপহার দিচ্ছেন তার নাম"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all outline-none"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">উপলক্ষ্য (Occasion)</label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all outline-none bg-white"
              value={formData.occasion}
              onChange={(e) => setFormData({ ...formData, occasion: e.target.value as Occasion })}
            >
              {Object.values(Occasion).map((occ) => (
                <option key={occ} value={occ}>{occ}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">মেজাজ (Mood)</label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all outline-none bg-white"
              value={formData.mood}
              onChange={(e) => setFormData({ ...formData, mood: e.target.value as Mood })}
            >
              {Object.values(Mood).map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">অন্যান্য তথ্য (Optional)</label>
            <input
              type="text"
              placeholder="যেমন: ছোট বোন বা প্রিয় বন্ধু"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all outline-none"
              value={formData.additionalInfo}
              onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all transform hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2 shadow-lg ${
            isLoading ? 'bg-orange-300 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              তৈরি হচ্ছে...
            </>
          ) : (
            <>
              ✨ লিরিক্স ও ক্যাপশন তৈরি করুন
            </>
          )}
        </button>
      </form>
    </section>
  );
};

export default InputSection;
