import React, { useState } from 'react';
import { SelectionForm } from './components/SelectionForm';
import { AngelPlayer } from './components/AngelPlayer';
import { AppState, UserSelection, AngelResponse, Language } from './types';
import { generateAngelExperience } from './services/geminiService';
import { Loader2, CloudSun, Moon, Sun } from 'lucide-react';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.Selection);
  const [angelData, setAngelData] = useState<AngelResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>(Language.zhTW);

  const t = TRANSLATIONS[language];

  const handleSelectionSubmit = async (selection: UserSelection) => {
    setState(AppState.Generating);
    setErrorMsg('');
    try {
      const result = await generateAngelExperience(selection);
      setAngelData(result);
      setState(AppState.Playing);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(t.errorBody);
      setState(AppState.Error);
    }
  };

  const handleReset = () => {
    setState(AppState.Selection);
    setAngelData(null);
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950 flex flex-col items-center p-4 md:p-8 font-sans text-slate-800 dark:text-slate-100 transition-colors duration-500">
        
        {/* Header */}
        <header className="absolute top-6 left-6 flex items-center gap-2 opacity-80">
          <CloudSun className="text-yellow-400 w-8 h-8" />
          <span className="font-bold text-xl tracking-tight text-blue-900 dark:text-blue-100">{t.appTitle}</span>
        </header>

        {/* Dark Mode Toggle */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-all border border-transparent dark:border-slate-600 shadow-sm"
          title="Toggle Theme"
        >
          {isDarkMode ? (
            <Sun className="w-6 h-6 text-yellow-300" />
          ) : (
            <Moon className="w-6 h-6 text-slate-600" />
          )}
        </button>

        {/* Main Content Area */}
        <main className="flex-1 w-full flex flex-col items-center justify-center mt-12 mb-12">
          
          {state === AppState.Selection && (
            <SelectionForm 
              onSubmit={handleSelectionSubmit} 
              language={language}
              setLanguage={setLanguage}
            />
          )}

          {state === AppState.Generating && (
            <div className="text-center animate-pulse flex flex-col items-center bg-white/60 dark:bg-slate-800/60 p-12 rounded-3xl backdrop-blur-sm shadow-xl border border-white/50 dark:border-slate-700">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 rounded-full"></div>
                <Loader2 className="w-16 h-16 text-blue-500 animate-spin relative z-10" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-gray-700 dark:text-gray-200">{t.loadingTitle}</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">{t.loadingSubtitle}</p>
              <div className="mt-4 text-xs text-gray-400 dark:text-gray-500">{t.loadingDetail}</div>
            </div>
          )}

          {state === AppState.Playing && angelData && (
            <AngelPlayer 
              data={angelData} 
              onReset={handleReset} 
              language={language}
            />
          )}

          {state === AppState.Error && (
            <div className="text-center bg-white/80 dark:bg-slate-800/80 p-8 rounded-2xl shadow-xl max-w-sm border border-white/50 dark:border-slate-700">
              <div className="text-red-400 font-bold text-xl mb-2">{t.errorTitle}</div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{errorMsg}</p>
              <button 
                onClick={handleReset}
                className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
              >
                {t.retry}
              </button>
            </div>
          )}

        </main>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm py-4">
          <p>{t.footer}</p>
        </footer>
      </div>
    </div>
  );
};

export default App;