import React, { useState } from 'react';
import { Gender, UserSelection, Language } from '../types';
import { STRUGGLES, TRANSLATIONS } from '../constants';
import { Sparkles, ArrowRight, ScanFace, Zap, CloudRain, PenTool } from 'lucide-react';

interface Props {
  onSubmit: (data: UserSelection) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const ICONS = {
  appearance: ScanFace,
  desire: Zap,
  future: CloudRain,
};

export const SelectionForm: React.FC<Props> = ({ onSubmit, language, setLanguage }) => {
  const [gender, setGender] = useState<Gender>(Gender.Female);
  const [customGender, setCustomGender] = useState('');
  
  const [selectedStruggleId, setSelectedStruggleId] = useState<string>(STRUGGLES[0].id);
  const [customStruggleText, setCustomStruggleText] = useState('');

  const t = TRANSLATIONS[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalStruggle = '';
    if (selectedStruggleId === 'custom') {
      finalStruggle = customStruggleText || t.struggleCustom;
    } else {
      // Get the localized label for the struggle
      finalStruggle = t.struggleOptions[selectedStruggleId as keyof typeof t.struggleOptions];
    }

    onSubmit({
      gender,
      customGender: gender === Gender.Custom ? customGender : undefined,
      struggle: finalStruggle,
      language
    });
  };

  return (
    <div className="w-full max-w-lg bg-white/80 dark:bg-slate-800/90 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50 dark:border-slate-700 animate-fade-in-up transition-colors duration-500">
      
      {/* Header & Language */}
      <div className="flex justify-between items-start mb-6">
        <div>
           <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-100 dark:bg-slate-700 rounded-full flex items-center justify-center shadow-inner">
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </div>
            {t.appTitle}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 ml-1">{t.appSubtitle}</p>
        </div>
        
        {/* Language Selector */}
        <div className="flex bg-white dark:bg-slate-900 rounded-lg p-1 border border-gray-200 dark:border-slate-700">
          {[
            { id: Language.zhTW, label: '繁' },
            { id: Language.zhCN, label: '简' },
            { id: Language.en, label: 'EN' }
          ].map(lang => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguage(lang.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                language === lang.id
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Gender Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t.genderLabel}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[Gender.Male, Gender.Female, Gender.Custom].map((g) => {
              let label = '';
              if (g === Gender.Male) label = t.genderMale;
              else if (g === Gender.Female) label = t.genderFemale;
              else label = t.genderCustom;

              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
                    gender === g
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-white dark:bg-slate-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {gender === Gender.Custom && (
            <input
              type="text"
              required
              placeholder={t.genderPlaceholder}
              value={customGender}
              onChange={(e) => setCustomGender(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-white/50 dark:bg-slate-900/50 dark:text-white transition-all"
            />
          )}
        </div>

        {/* Struggle Selection (Grid with Icons) */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t.struggleLabel}
          </label>
          
          <div className="grid grid-cols-2 gap-4">
            {STRUGGLES.map((s) => {
              const Icon = ICONS[s.id as keyof typeof ICONS] || Sparkles;
              const isSelected = selectedStruggleId === s.id;
              // Get localized label from translations
              const label = t.struggleOptions[s.id as keyof typeof t.struggleOptions];
              
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedStruggleId(s.id)}
                  className={`relative p-4 rounded-2xl border text-left transition-all duration-200 group flex flex-col items-center justify-center gap-2 aspect-[4/3] ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 ring-2 ring-blue-500 dark:ring-blue-400'
                      : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-700/30 hover:bg-gray-50 dark:hover:bg-slate-700/60'
                  }`}
                >
                  <Icon className={`w-8 h-8 transition-colors ${isSelected ? 'text-blue-600 dark:text-blue-300' : 'text-gray-400 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200'}`} />
                  <span className={`text-sm font-medium text-center leading-tight ${isSelected ? 'text-blue-800 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
                    {label}
                  </span>
                </button>
              );
            })}

            {/* Custom Option Card */}
            <button
              type="button"
              onClick={() => setSelectedStruggleId('custom')}
              className={`relative p-4 rounded-2xl border text-left transition-all duration-200 group flex flex-col items-center justify-center gap-2 aspect-[4/3] ${
                selectedStruggleId === 'custom'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 ring-2 ring-blue-500 dark:ring-blue-400'
                  : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-700/30 hover:bg-gray-50 dark:hover:bg-slate-700/60'
              }`}
            >
              <PenTool className={`w-8 h-8 transition-colors ${selectedStruggleId === 'custom' ? 'text-blue-600 dark:text-blue-300' : 'text-gray-400 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200'}`} />
               <span className={`text-sm font-medium text-center ${selectedStruggleId === 'custom' ? 'text-blue-800 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
                 {t.struggleCustom}
               </span>
            </button>
          </div>

          {/* Custom Input Field (Shows only if custom is selected) */}
          {selectedStruggleId === 'custom' && (
             <div className="animate-fade-in pt-2">
                <input 
                  type="text"
                  placeholder={t.strugglePlaceholder}
                  className="w-full p-4 rounded-xl border border-blue-300 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-900/20 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white placeholder-gray-400"
                  value={customStruggleText}
                  onChange={(e) => setCustomStruggleText(e.target.value)}
                  autoFocus
                />
             </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
        >
          <span>{t.submitBtn}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
};