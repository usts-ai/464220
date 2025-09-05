import React from 'react';
import { motion } from 'framer-motion';
import { IoMdHome, IoMdNotifications, IoMdStats, IoMdSettings, IoMdHelpCircle } from 'react-icons/io';

interface FooterProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

const Footer: React.FC<FooterProps> = ({ currentTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: IoMdHome, label: 'Accueil' },
    { id: 'stats', icon: IoMdStats, label: 'Statistiques' },
    { id: 'notifications', icon: IoMdNotifications, label: 'Alertes' },
    { id: 'settings', icon: IoMdSettings, label: 'Réglages' },
    { id: 'help', icon: IoMdHelpCircle, label: 'Aide' }
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-40">
      <div className="flex justify-around items-center py-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              whileTap={{ scale: 0.9 }}
              className={`flex flex-col items-center py-2 px-3 ${
                isActive ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              <motion.div
                animate={{ 
                  y: isActive ? [0, -5, 0] : 0,
                  scale: isActive ? 1.2 : 1
                }}
                transition={{ 
                  duration: 0.3, 
                  type: "spring", 
                  stiffness: 300
                }}
              >
                <Icon size={24} />
              </motion.div>
              <span className="text-xs mt-1">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="underline"
                  className="h-1 w-6 bg-blue-600 rounded-full mt-1"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </footer>
  );
};

export default Footer;
