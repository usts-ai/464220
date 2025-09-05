import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoMdPower, IoMdPause, IoMdOptions, IoMdWarning } from 'react-icons/io';

interface ControlPanelProps {
  isRunning: boolean;
  onTogglePower: () => void;
  language: string;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ isRunning, onTogglePower, language }) => {
  const [selectedGrain, setSelectedGrain] = useState<string>('millet');
  const [grindSize, setGrindSize] = useState<number>(3);
  const [quantity, setQuantity] = useState<number>(2);

  const labels = {
    fr: {
      title: 'Panneau de contrôle',
      powerOn: 'Démarrer',
      powerOff: 'Arrêter',
      grainType: 'Type de céréale',
      grindSize: 'Finesse de mouture',
      quantity: 'Quantité (kg)',
      coarse: 'Grossière',
      fine: 'Fine',
      millet: 'Mil',
      corn: 'Maïs',
      wheat: 'Blé',
      rice: 'Riz',
      lowQty: 'Faible',
      highQty: 'Élevée',
      warning: 'Attention : Vérifiez que la cuve est correctement positionnée',
    },
    wol: {
      title: 'Kontrol bi',
      powerOn: 'Tambali',
      powerOff: 'Taxawal',
      grainType: 'Xëtu pepp bi',
      grindSize: 'Dëgëraayu wol bi',
      quantity: 'Diisaay bi (kg)',
      coarse: 'Bu yaatu',
      fine: 'Bu sew',
      millet: 'Dugub',
      corn: 'Mbool',
      wheat: 'Blé',
      rice: 'Ceeb',
      lowQty: 'Néew na',
      highQty: 'Bari na',
      warning: 'Moytul: Seetal ndax ndab li jekk na',
    },
    en: {
      title: 'Control Panel',
      powerOn: 'Start',
      powerOff: 'Stop',
      grainType: 'Grain type',
      grindSize: 'Grind size',
      quantity: 'Quantity (kg)',
      coarse: 'Coarse',
      fine: 'Fine',
      millet: 'Millet',
      corn: 'Corn',
      wheat: 'Wheat',
      rice: 'Rice',
      lowQty: 'Low',
      highQty: 'High',
      warning: 'Warning: Make sure the container is properly positioned',
    }
  };

  const text = labels[language as keyof typeof labels] || labels.fr;

  const grainOptions = [
    { id: 'millet', name: text.millet, color: 'bg-yellow-200' },
    { id: 'corn', name: text.corn, color: 'bg-yellow-400' },
    { id: 'wheat', name: text.wheat, color: 'bg-amber-600' },
    { id: 'rice', name: text.rice, color: 'bg-gray-100' }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-4 mb-4"
    >
      <h3 className="text-lg font-semibold mb-4">{text.title}</h3>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">{text.grainType}</p>
        <div className="grid grid-cols-4 gap-2">
          {grainOptions.map((grain) => (
            <motion.button
              key={grain.id}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => setSelectedGrain(grain.id)}
              className={`py-2 px-1 rounded-lg text-center text-xs sm:text-sm ${
                selectedGrain === grain.id
                  ? 'ring-2 ring-blue-500 font-medium'
                  : 'border border-gray-300'
              } ${grain.color}`}
            >
              {grain.name}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <p className="text-sm text-gray-500">{text.grindSize}</p>
          <div className="flex items-center text-xs">
            <span className="text-gray-500 mr-3">{text.coarse}</span>
            <span className="text-gray-500">{text.fine}</span>
          </div>
        </div>
        
        <input
          type="range"
          min={1}
          max={5}
          value={grindSize}
          onChange={(e) => setGrindSize(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        
        <div className="flex justify-between mt-1">
          <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">1</span>
          <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">2</span>
          <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">3</span>
          <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">4</span>
          <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">5</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <p className="text-sm text-gray-500">{text.quantity}</p>
          <div className="flex items-center text-xs">
            <span className="text-gray-500 mr-3">{text.lowQty}</span>
            <span className="text-gray-500">{text.highQty}</span>
          </div>
        </div>
        
        <input
          type="range"
          min={1}
          max={10}
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        
        <div className="text-center mt-1">
          <span className="text-sm font-medium">{quantity} kg</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-2 mb-4 p-2 bg-yellow-50 border-l-4 border-yellow-400 rounded flex items-start space-x-2 text-xs sm:text-sm"
      >
        <IoMdWarning className="text-yellow-500 text-lg flex-shrink-0" />
        <p className="text-yellow-800">{text.warning}</p>
      </motion.div>

      <motion.button
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={onTogglePower}
        className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 ${
          isRunning
            ? 'bg-red-500 hover:bg-red-600 text-white'
            : 'bg-green-500 hover:bg-green-600 text-white'
        }`}
      >
        <motion.div
          animate={isRunning ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 1, repeat: isRunning ? Infinity : 0 }}
        >
          <IoMdPower size={20} />
        </motion.div>
        <span className="font-medium">{isRunning ? text.powerOff : text.powerOn}</span>
      </motion.button>
    </motion.div>
  );
};

export default ControlPanel;
