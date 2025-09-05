import React from 'react';
import { motion } from 'framer-motion';

interface MachineStatusProps {
  status: 'running' | 'stopped' | 'maintenance' | 'error';
  progress?: number;
  language: string;
}

const MachineStatus: React.FC<MachineStatusProps> = ({ status, progress = 0, language }) => {
  const statusMap: Record<string, Record<'running' | 'stopped' | 'maintenance' | 'error', string>> = {
    fr: {
      running: 'En fonctionnement',
      stopped: 'Arrêté',
      maintenance: 'En maintenance',
      error: 'Erreur détectée'
    },
    wol: {
      running: 'Dox bi miy dox',
      stopped: 'Dox bi taxaw na',
      maintenance: 'Dangay defaraat',
      error: 'Dañu gis njumte'
    },
    en: {
      running: 'Running',
      stopped: 'Stopped',
      maintenance: 'Maintenance',
      error: 'Error detected'
    }
  };

  const statusColors = {
    running: 'bg-green-500',
    stopped: 'bg-gray-500',
    maintenance: 'bg-yellow-500',
    error: 'bg-red-500'
  };

  const statusIcons = {
    running: (
      <motion.div 
        animate={{ 
          rotate: 360 
        }} 
        transition={{ 
          repeat: Infinity, 
          duration: 3, 
          ease: "linear" 
        }}
        className="w-6 h-6"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="15 85" />
          <circle cx="12" cy="12" r="5" fill="currentColor" />
        </svg>
      </motion.div>
    ),
    stopped: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    maintenance: (
      <motion.div 
        animate={{ 
          rotate: [-10, 10, -10] 
        }} 
        transition={{ 
          repeat: Infinity, 
          duration: 1.5 
        }}
        className="w-6 h-6"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <path d="M14 7L17 4M17 4L20 7M17 4V13M6 20L3 17M3 17L6 14M3 17H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    ),
    error: (
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [1, 0.8, 1]
        }} 
        transition={{ 
          repeat: Infinity, 
          duration: 1 
        }}
        className="w-6 h-6"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    ),
  };

  const statusText = statusMap[language] ? statusMap[language][status] : statusMap.fr[status];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl bg-white shadow-lg overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">État du moulin</h3>
          <motion.div 
            className={`${statusColors[status]} text-white px-3 py-1 rounded-full flex items-center space-x-2`}
          >
            {statusIcons[status]}
            <span>{statusText}</span>
          </motion.div>
        </div>

        {status === 'running' && (
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progression</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-blue-600 rounded-full"
              />
            </div>
          </div>
        )}

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 flex justify-between items-center"
        >
          <div>
            <p className="text-sm text-gray-600">Température</p>
            <p className="font-semibold">42°C</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Durée de fonct.</p>
            <p className="font-semibold">01:24:36</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Dernier entretien</p>
            <p className="font-semibold">3j</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MachineStatus;
