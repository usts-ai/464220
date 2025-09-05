import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoMdMenu, IoMdClose, IoMdSettings, IoMdHelp, IoMdPerson } from 'react-icons/io';

interface HeaderProps {
  language: string;
  onLanguageChange: (lang: string) => void;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languageOptions = [
    { code: 'fr', name: 'Français' },
    { code: 'wol', name: 'Wolof' },
    { code: 'en', name: 'English' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0 },
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  };

  const iconVariants = {
    hover: { scale: 1.2, rotate: 5, transition: { duration: 0.2 } }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-800 to-blue-600 text-white z-50 shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <motion.div 
              whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="font-bold text-white">SM</span>
              </div>
            </motion.div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Sunu Moulin</h1>
              <p className="text-xs text-blue-100">SmartEco</p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center space-x-6">
            {languageOptions.map((lang) => (
              <motion.button
                key={lang.code}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onLanguageChange(lang.code)}
                className={`text-sm py-1 px-2 rounded ${
                  language === lang.code 
                    ? 'bg-white text-blue-600 font-bold' 
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                {lang.name}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover="hover"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-blue-700 focus:outline-none"
            aria-label="Menu"
          >
            <motion.div variants={iconVariants}>
              {isMenuOpen ? <IoMdClose size={24} /> : <IoMdMenu size={24} />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Menu mobile */}
      <motion.div
        initial="hidden"
        animate={isMenuOpen ? "visible" : "hidden"}
        variants={menuVariants}
        className="md:hidden absolute top-full left-0 right-0 bg-blue-700 shadow-xl"
      >
        <div className="container mx-auto p-4">
          <div className="space-y-3">
            <div className="space-y-2 border-b border-blue-600 pb-3">
              <p className="text-blue-200 text-sm">Langue</p>
              {languageOptions.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLanguageChange(lang.code);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded ${
                    language === lang.code 
                      ? 'bg-white text-blue-600 font-bold' 
                      : 'text-white hover:bg-blue-600'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              <motion.a 
                whileHover={{ x: 5 }}
                href="#" 
                className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-blue-600 rounded"
              >
                <IoMdPerson size={20} />
                <span>Mon Profil</span>
              </motion.a>
              <motion.a 
                whileHover={{ x: 5 }}
                href="#" 
                className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-blue-600 rounded"
              >
                <IoMdSettings size={20} />
                <span>Paramètres</span>
              </motion.a>
              <motion.a 
                whileHover={{ x: 5 }}
                href="#" 
                className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-blue-600 rounded"
              >
                <IoMdHelp size={20} />
                <span>Aide</span>
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
