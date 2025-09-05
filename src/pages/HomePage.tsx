import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MachineStatus from '../components/MachineStatus';
import ControlPanel from '../components/ControlPanel';
import StatisticsPanel from '../components/StatisticsPanel';
import NotificationsPanel from '../components/NotificationsPanel';
import AuthPanel from '../components/AuthPanel';

const HomePage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState('home');
  const [language, setLanguage] = useState('fr');
  const [machineStatus, setMachineStatus] = useState<'running' | 'stopped' | 'maintenance' | 'error'>('stopped');
  const [progressPercentage, setProgressPercentage] = useState(0);

  useEffect(() => {
    // Simuler un temps de chargement
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
    }, 1000);
  };

  const handlePowerToggle = () => {
    if (machineStatus === 'running') {
      setMachineStatus('stopped');
      setProgressPercentage(0);
    } else {
      setMachineStatus('running');
      
      // Simulation de la progression
      let progress = 0;
      const interval = setInterval(() => {
        progress += 1;
        setProgressPercentage(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          setMachineStatus('stopped');
        }
      }, 300);
    }
  };

  // Contenus pour chaque onglet
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <MachineStatus 
              status={machineStatus} 
              progress={progressPercentage} 
              language={language} 
            />
            <ControlPanel 
              isRunning={machineStatus === 'running'} 
              onTogglePower={handlePowerToggle}
              language={language}
            />
          </motion.div>
        );
        
      case 'stats':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <StatisticsPanel language={language} />
          </motion.div>
        );
        
      case 'notifications':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <NotificationsPanel language={language} />
          </motion.div>
        );
        
      case 'settings':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-4 mb-4"
          >
            <h3 className="text-lg font-semibold mb-4">
              {language === 'fr' ? 'Réglages' : language === 'wol' ? 'Paramètres yi' : 'Settings'}
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">
                  {language === 'fr' ? 'Langue' : language === 'wol' ? 'Làkk' : 'Language'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['fr', 'wol', 'en'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-4 py-2 rounded ${
                        language === lang 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white border border-gray-300'
                      }`}
                    >
                      {lang === 'fr' ? 'Français' : lang === 'wol' ? 'Wolof' : 'English'}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium mb-2">
                  {language === 'fr' ? 'Thème' : language === 'wol' ? 'Melokaan' : 'Theme'}
                </h4>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded">
                    {language === 'fr' ? 'Clair' : language === 'wol' ? 'Leer' : 'Light'}
                  </button>
                  <button className="px-4 py-2 bg-gray-800 text-white rounded">
                    {language === 'fr' ? 'Sombre' : language === 'wol' ? 'Lëndëm' : 'Dark'}
                  </button>
                </div>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium mb-2">
                  {language === 'fr' ? 'Notifications' : language === 'wol' ? 'Yëglé yi' : 'Notifications'}
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>
                      {language === 'fr' ? 'Alertes sonores' : language === 'wol' ? 'Yëglé yu dégg' : 'Sound alerts'}
                    </span>
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>
                      {language === 'fr' ? 'Vibrations' : language === 'wol' ? 'Yëngu-yëngu' : 'Vibrations'}
                    </span>
                    <div className="w-12 h-6 bg-gray-300 rounded-full relative">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
        
      case 'help':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-4 mb-4"
          >
            <h3 className="text-lg font-semibold mb-4">
              {language === 'fr' ? 'Aide' : language === 'wol' ? 'Ndimbal' : 'Help'}
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800">
                  {language === 'fr' ? 'Tutoriels vidéo' : language === 'wol' ? 'Njàngal si vidéo' : 'Video tutorials'}
                </h4>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">▶</div>
                    <span>
                      {language === 'fr' 
                        ? 'Comment utiliser le moulin' 
                        : language === 'wol' 
                          ? 'Nan ngay jëfandikoo moulin bi' 
                          : 'How to use the mill'}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">▶</div>
                    <span>
                      {language === 'fr' 
                        ? 'Entretien et nettoyage' 
                        : language === 'wol' 
                          ? 'Nettoyal ak entretien' 
                          : 'Maintenance and cleaning'}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium">
                  {language === 'fr' ? 'FAQ' : language === 'wol' ? 'Laaj yi sax di laajoo' : 'FAQ'}
                </h4>
                <div className="mt-2 space-y-3">
                  <div>
                    <h5 className="font-medium">
                      {language === 'fr' 
                        ? 'Comment changer de type de grain ?' 
                        : language === 'wol' 
                          ? 'Naka lañuy soppi xëtu pepp bi ?' 
                          : 'How to change grain type?'}
                    </h5>
                    <p className="text-sm text-gray-600 mt-1">
                      {language === 'fr' 
                        ? 'Appuyez sur l\'onglet d\'accueil, puis sélectionnez le type de grain dans le panneau de contrôle.' 
                        : language === 'wol' 
                          ? 'Bësal ci onglet bu njëkk bi, doora tann xëtu pepp bi.' 
                          : 'Go to home tab, then select grain type in the control panel.'}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-medium">
                      {language === 'fr' 
                        ? 'Que faire en cas d\'erreur ?' 
                        : language === 'wol' 
                          ? 'Lan lañuy def su amee njumte ?' 
                          : 'What to do in case of error?'}
                    </h5>
                    <p className="text-sm text-gray-600 mt-1">
                      {language === 'fr' 
                        ? 'Consultez l\'onglet Alertes pour voir les détails de l\'erreur et suivez les instructions de dépannage.' 
                        : language === 'wol' 
                          ? 'Xoolal ci onglet Yëglé yi ngir gis li waral njumte li ak naka lañuy defaraat.' 
                          : 'Check the Alerts tab to see error details and follow troubleshooting instructions.'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium">
                  {language === 'fr' ? 'Contact support' : language === 'wol' ? 'Jokkoo ak ndimbal' : 'Support contact'}
                </h4>
                <div className="mt-2">
                  <p className="text-blue-600 font-medium">support@sunumoulin.sn</p>
                  <p className="mt-1">+221 78 123 45 67</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
        
      default:
        return null;
    }
  };

  // Loading animation
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-20 h-20 mx-auto mb-4"
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" strokeDasharray="70 100" />
            </svg>
          </motion.div>
          <h2 className="text-xl font-medium text-blue-800">
            {language === 'fr' 
              ? 'Chargement...' 
              : language === 'wol' 
                ? 'Di xaar...' 
                : 'Loading...'}
          </h2>
        </div>
      </div>
    );
  }

  // Authentication screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4 sm:p-6">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center mb-8"
          >
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="font-bold text-xl text-white">SM</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-800">Sunu Moulin</h1>
                <p className="text-sm text-blue-600">SmartEco</p>
              </div>
            </div>
          </motion.div>
          
          <AuthPanel onLogin={handleLogin} language={language} />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex justify-center space-x-4"
          >
            <button 
              onClick={() => setLanguage('fr')}
              className={`px-4 py-2 rounded ${language === 'fr' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            >
              Français
            </button>
            <button 
              onClick={() => setLanguage('wol')}
              className={`px-4 py-2 rounded ${language === 'wol' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            >
              Wolof
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-4 py-2 rounded ${language === 'en' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            >
              English
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Main application after authentication
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header language={language} onLanguageChange={setLanguage} />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        <AnimatePresence mode="wait">
          {renderTabContent()}
        </AnimatePresence>
      </main>
      
      <Footer currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
};

export default HomePage;
