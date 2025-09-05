import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoMdQrScanner, IoMdFingerPrint, IoMdKeypad, IoMdArrowForward } from 'react-icons/io';

interface AuthPanelProps {
  onLogin: () => void;
  language: string;
}

const AuthPanel: React.FC<AuthPanelProps> = ({ onLogin, language }) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('qr');
  const [pinInput, setPinInput] = useState<string>('');

  const labels = {
    fr: {
      title: 'Connexion',
      subtitle: 'Connectez-vous pour utiliser le moulin',
      qrMethod: 'Scanner QR Code',
      pinMethod: 'Code PIN',
      cardMethod: 'Carte utilisateur',
      pinPlaceholder: 'Entrez votre code PIN',
      scanInstructions: 'Placez le code QR dans le cadre',
      cardInstructions: 'Approchez votre carte du lecteur',
      login: 'Se connecter',
      scanQrToLogin: 'Scannez le QR code pour vous connecter',
    },
    wol: {
      title: 'Dugg',
      subtitle: 'Duggal ngir jëfandikoo moulin bi',
      qrMethod: 'Scanne code QR bi',
      pinMethod: 'Code PIN',
      cardMethod: 'Sa kart',
      pinPlaceholder: 'Duggalal sa code PIN',
      scanInstructions: 'Tegal code QR bi ci biir këddu gi',
      cardInstructions: 'Jegñaalal sa kart ci lecteur bi',
      login: 'Duggal',
      scanQrToLogin: 'Scanne code QR bi ngir dugg',
    },
    en: {
      title: 'Login',
      subtitle: 'Login to use the mill',
      qrMethod: 'Scan QR Code',
      pinMethod: 'PIN Code',
      cardMethod: 'User Card',
      pinPlaceholder: 'Enter your PIN code',
      scanInstructions: 'Place the QR code in the frame',
      cardInstructions: 'Bring your card close to the reader',
      login: 'Login',
      scanQrToLogin: 'Scan QR code to login',
    }
  };

  const text = labels[language as keyof typeof labels] || labels.fr;

  const authMethods = [
    { id: 'qr', name: text.qrMethod, icon: IoMdQrScanner },
    { id: 'pin', name: text.pinMethod, icon: IoMdKeypad },
    { id: 'card', name: text.cardMethod, icon: IoMdFingerPrint },
  ];

  const handlePinInput = (digit: string) => {
    if (pinInput.length < 4) {
      const newPin = pinInput + digit;
      setPinInput(newPin);
      if (newPin.length === 4) {
        setTimeout(() => {
          onLogin();
        }, 800);
      }
    }
  };

  const handleDeletePin = () => {
    if (pinInput.length > 0) {
      setPinInput(pinInput.slice(0, -1));
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const renderAuthContent = () => {
    switch (selectedMethod) {
      case 'qr':
        return (
          <motion.div 
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-64 h-64 border-2 border-blue-400 rounded-lg relative mb-6 flex items-center justify-center"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-400 text-sm text-center px-4">{text.scanInstructions}</p>
              </div>
              
              <motion.div
                className="absolute top-0 left-0 right-0 h-1 bg-blue-500 origin-left"
                animate={{
                  scaleX: [0, 1, 0],
                  y: [0, 264, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <svg className="absolute top-0 left-0 w-16 h-16 text-blue-500 opacity-80">
                <path d="M 0 8 L 8 8 L 8 0 L 0 0 Z" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
              
              <svg className="absolute top-0 right-0 w-16 h-16 text-blue-500 opacity-80">
                <path d="M 16 8 L 8 8 L 8 0 L 16 0 Z" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
              
              <svg className="absolute bottom-0 left-0 w-16 h-16 text-blue-500 opacity-80">
                <path d="M 0 8 L 8 8 L 8 16 L 0 16 Z" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
              
              <svg className="absolute bottom-0 right-0 w-16 h-16 text-blue-500 opacity-80">
                <path d="M 16 8 L 8 8 L 8 16 L 16 16 Z" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </motion.div>
            
            <p className="text-gray-600 text-sm">{text.scanQrToLogin}</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLogin}
              className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg"
            >
              <span>{text.login}</span>
              <IoMdArrowForward />
            </motion.button>
          </motion.div>
        );
        
      case 'pin':
        return (
          <motion.div 
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            <div className="mb-8 flex justify-center">
              <div className="flex space-x-4">
                {[0, 1, 2, 3].map((i) => (
                  <div 
                    key={i} 
                    className={`w-4 h-4 rounded-full ${
                      i < pinInput.length ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <motion.button
                  key={num}
                  whileHover={{ scale: 1.1, backgroundColor: '#EBF4FF' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handlePinInput(num.toString())}
                  className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-semibold"
                >
                  {num}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDeletePin}
                className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center"
              >
                ⌫
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: '#EBF4FF' }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handlePinInput('0')}
                className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-semibold"
              >
                0
              </motion.button>
              <div className="w-16 h-16" /> {/* Empty placeholder */}
            </div>
          </motion.div>
        );
        
      case 'card':
        return (
          <motion.div 
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            <motion.div 
              initial={{ y: 10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-64 h-40 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl shadow-xl mb-8 flex items-center justify-center"
            >
              <div className="w-12 h-12 border-2 border-white rounded-full m-2 absolute top-4 right-4"></div>
              <div className="h-10 bg-yellow-500 w-full max-w-[80%] absolute bottom-6 rounded-md"></div>
            </motion.div>
            
            <p className="text-gray-600 mb-8">{text.cardInstructions}</p>
            
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2
              }}
              className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center"
            >
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [0.8, 1, 0.8]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2
                }}
                className="w-10 h-10 bg-blue-600 rounded-full"
              />
            </motion.div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLogin}
              className="mt-8 bg-blue-600 text-white py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg"
            >
              <span>{text.login}</span>
              <IoMdArrowForward />
            </motion.button>
          </motion.div>
        );
        
      default:
        return null;
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto mb-4"
    >
      <motion.div variants={itemVariants} className="text-center mb-8">
        <h2 className="text-2xl font-bold text-blue-800">{text.title}</h2>
        <p className="text-gray-600 mt-1">{text.subtitle}</p>
      </motion.div>
      
      <motion.div variants={itemVariants} className="flex justify-center space-x-4 mb-8">
        {authMethods.map((method) => {
          const Icon = method.icon;
          return (
            <motion.button
              key={method.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMethod(method.id)}
              className={`flex flex-col items-center py-3 px-4 rounded-lg ${
                selectedMethod === method.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Icon size={24} />
              <span className="text-sm mt-2">{method.name}</span>
            </motion.button>
          );
        })}
      </motion.div>
      
      {renderAuthContent()}
    </motion.div>
  );
};

export default AuthPanel;
