import React, { useState, useCallback, useEffect } from 'react';
import { analyzeArtwork } from './services/geminiService';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { Loader } from './components/Loader';
import { Footer } from './components/Footer';
import { ErrorIcon } from './components/IconComponents';
import { HomePage } from './components/HomePage';
import { CertificateGenerator } from './components/CertificateGenerator';
import { AdminLogin } from './components/AdminLogin';
import { useLocalization } from './hooks/useLocalization';

export type Profile = 'artist' | 'curator' | 'student' | 'collector';

const App: React.FC = () => {
  const { lang, setLanguage, t } = useLocalization();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [primaryIndex, setPrimaryIndex] = useState<number>(0);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [coaOpen, setCoaOpen] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(sessionStorage.getItem('coa_token'));
  const [loginOpen, setLoginOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('app_theme') as 'light' | 'dark') || 'dark');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Apply theme to document element and persist
  useEffect(() => {
    try {
      if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem('app_theme', theme);
    } catch (e) {
      // ignore when running in unusual environments
      console.warn('Could not persist theme', e);
    }
  }, [theme]);
  
  const handleProfileSelect = (selectedProfile: Profile) => {
    setProfile(selectedProfile);
  };

  const handleImageChange = (file: File | null) => {
    // kept for compatibility if some callers still use single-file handler
    if (file) {
      setFiles([file]);
      setPrimaryIndex(0);
      setAnalysis(null);
      setError(null);
    }
  };

  const handleFilesChange = (newFiles: File[]) => {
    // append new files to existing list
    setFiles(prev => [...prev, ...newFiles]);
    setPrimaryIndex(0);
    setAnalysis(null);
    setError(null);
  };

  const handleAnalysis = useCallback(async () => {
    if (!files || files.length === 0) {
      setError(t.main.error.noImage);
      return;
    }
    if (!profile) {
      setError(t.main.error.noProfile);
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
  const primaryFile = files[primaryIndex] ?? files[0];
  const result = await analyzeArtwork(primaryFile, profile, t);
      setAnalysis(result);
    } catch (err) {
      console.error("Analysis failed:", err);
      setError(t.main.error.generic);
    } finally {
      setIsLoading(false);
    }
  }, [files, primaryIndex, profile, t]);
  
  const resetState = () => {
    setFiles([]);
    setPrimaryIndex(0);
    setAnalysis(null);
    setError(null);
    setIsLoading(false);
    setProfile(null);
  }
  
  if (!profile) {
    return <HomePage onProfileSelect={handleProfileSelect} lang={lang} setLanguage={setLanguage} t={t} />;
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-blue-900/40 text-gray-200 font-sans flex flex-col`}>
      <Header t={t} onOpenLogin={() => setLoginOpen(true)} isLogged={!!authToken} onLogout={() => { sessionStorage.removeItem('coa_token'); setAuthToken(null); }} theme={theme} onSetTheme={setTheme} />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <div className="w-full max-w-7xl bg-gray-800/50 rounded-2xl shadow-2xl backdrop-blur-lg border border-gray-700/50 overflow-hidden">
          <div className="p-6 md:p-8">
             <div className="text-center mb-6 border-b border-gray-700/50 pb-4">
                 <p className="text-gray-400">{t.main.perspective} <span className="font-bold text-blue-400 capitalize">{t.home.profiles[profile].name}</span></p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="flex flex-col space-y-6">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">{t.main.upload.title}</h2>
                <ImageUploader files={files} onFilesChange={handleFilesChange} primaryIndex={primaryIndex} onSetPrimary={setPrimaryIndex} onRemoveFile={(index) => {
                  // remove file at index (functional update)
                  setFiles(prev => {
                    const next = prev.filter((_, i) => i !== index);
                    // adjust primaryIndex if necessary
                    setPrimaryIndex(prevPrimary => Math.min(prevPrimary, Math.max(0, next.length - 1)));
                    return next;
                  });
                }} t={t} profile={profile} />
                 <div className="flex space-x-4">
                  <button
                    onClick={handleAnalysis}
                    disabled={files.length === 0 || isLoading}
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    {isLoading ? t.main.buttons.analyzing : t.main.buttons.analyze}
                  </button>
                  {profile === 'artist' && (
                    <button
                      onClick={() => setCoaOpen(true)}
                      disabled={files.length === 0}
                      className="px-4 py-3 border border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-200 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-colors duration-200"
                    >
                      {t.certificate.generateButton}
                    </button>
                  )}
                    <button
                      onClick={resetState}
                      className="px-6 py-3 border border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-300 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-colors duration-200"
                    >
                      {t.main.buttons.changeProfile}
                    </button>
                </div>
              </div>
              <div className="flex flex-col space-y-6">
                 <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-green-400">{t.main.analysis.title}</h2>
                <div className="h-[500px] bg-gray-900/70 rounded-lg p-6 border border-gray-700/50 overflow-y-auto relative">
                  {isLoading && <Loader t={t}/>}
                  {error && (
                    <div className="text-red-400 flex flex-col items-center justify-center h-full">
                      <ErrorIcon className="w-16 h-16 mb-4"/>
                      <p className="font-semibold text-lg">{t.main.error.title}</p>
                      <p className="text-center">{error}</p>
                    </div>
                  )}
                  {analysis && <AnalysisDisplay analysis={analysis} />}
                  {!isLoading && !error && !analysis && (
                    <div className="text-gray-500 flex items-center justify-center h-full">
                      <p>{t.main.placeholder}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {profile === 'artist' && (
        <CertificateGenerator
          open={coaOpen}
          onClose={() => setCoaOpen(false)}
          t={t}
          token={authToken}
          primaryFile={files[primaryIndex]}
          defaultValues={{
            artworkTitle: files[primaryIndex]?.name ?? '',
          }}
        />
      )}

      {/* Admin login modal */}
      <AdminLogin open={loginOpen} onClose={() => setLoginOpen(false)} onSuccess={(token) => setAuthToken(token)} />
      <Footer t={t}/>
    </div>
  );
};

export default App;