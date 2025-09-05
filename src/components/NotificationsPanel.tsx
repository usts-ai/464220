import React from 'react';
import { motion } from 'framer-motion';
import { IoMdAlert, IoMdCheckmarkCircle, IoMdInformationCircle, IoMdWarning } from 'react-icons/io';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface NotificationsPanelProps {
  language: string;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ language }) => {
  const labels = {
    fr: {
      title: 'Notifications & Alertes',
      emptyState: 'Aucune notification pour le moment',
      markAllRead: 'Marquer tout comme lu',
      clearAll: 'Tout effacer',
      readMore: 'En savoir plus',
      notificationTypes: {
        maintenance: 'Maintenance requise',
        performance: 'Performance optimale',
        warning: 'Attention',
        alert: 'Alerte système'
      },
      notifications: [
        {
          id: '1',
          type: 'warning',
          title: 'Niveau de grain faible',
          message: 'Le niveau de grain dans le réservoir est inférieur à 15%. Pensez à ajouter du grain pour éviter une interruption.',
          time: 'Il y a 5 min',
          read: false
        },
        {
          id: '2',
          type: 'error',
          title: 'Surchauffe détectée',
          message: 'La température du moteur a dépassé le seuil normal. Un ralentissement automatique a été appliqué.',
          time: 'Il y a 23 min',
          read: false
        },
        {
          id: '3',
          type: 'info',
          title: 'Maintenance programmée',
          message: 'Une maintenance préventive est recommandée d\'ici 2 jours. Consultez le guide d\'entretien.',
          time: 'Il y a 2h',
          read: true
        },
        {
          id: '4',
          type: 'success',
          title: 'Mise à jour terminée',
          message: 'La dernière mise à jour du firmware a été installée avec succès. De nouvelles fonctionnalités sont disponibles.',
          time: 'Hier',
          read: true
        }
      ]
    },
    wol: {
      title: 'Yëglé yi',
      emptyState: 'Amul benn yëglé léegi',
      markAllRead: 'Markal lépp ni jàng',
      clearAll: 'Far lépp',
      readMore: 'Gën di xam',
      notificationTypes: {
        maintenance: 'Dañu war di defaraat',
        performance: 'Doxin bu baax',
        warning: 'Moytu',
        alert: 'Danger'
      },
      notifications: [
        {
          id: '1',
          type: 'warning',
          title: 'Pepp bi néew na',
          message: 'Pepp bi ci dencukaay bi néew na, topp na 15%. Bul fatte di dolé pepp ngir baña taxaw.',
          time: '5 min ci ginaaw',
          read: false
        },
        {
          id: '2',
          type: 'error',
          title: 'Tang bu bari',
          message: 'Tangaay motëru bi romb na lu mën doon. Dañu wàññi doxin bi.',
          time: '23 min ci ginaaw',
          read: false
        },
        {
          id: '3',
          type: 'info',
          title: 'Defaraat bu programmé',
          message: 'Dañu lay digël defaraat ci 2 fan yiy ñëw. Xoolal téere bi.',
          time: '2h ci ginaaw',
          read: true
        },
        {
          id: '4',
          type: 'success',
          title: 'Yeesal gi jeex na',
          message: 'Yeesal bu mujj bi dafa sottal bu baax. Dannoo jot ay bees jëfandikoo.',
          time: 'Démb',
          read: true
        }
      ]
    },
    en: {
      title: 'Notifications & Alerts',
      emptyState: 'No notifications at the moment',
      markAllRead: 'Mark all as read',
      clearAll: 'Clear all',
      readMore: 'Read more',
      notificationTypes: {
        maintenance: 'Maintenance required',
        performance: 'Optimal performance',
        warning: 'Warning',
        alert: 'System alert'
      },
      notifications: [
        {
          id: '1',
          type: 'warning',
          title: 'Low grain level',
          message: 'Grain level in the reservoir is below 15%. Consider adding grain to avoid interruption.',
          time: '5 min ago',
          read: false
        },
        {
          id: '2',
          type: 'error',
          title: 'Overheating detected',
          message: 'Motor temperature has exceeded normal threshold. Automatic slowdown has been applied.',
          time: '23 min ago',
          read: false
        },
        {
          id: '3',
          type: 'info',
          title: 'Maintenance scheduled',
          message: 'Preventive maintenance is recommended within 2 days. Check maintenance guide.',
          time: '2h ago',
          read: true
        },
        {
          id: '4',
          type: 'success',
          title: 'Update completed',
          message: 'Latest firmware update has been successfully installed. New features are available.',
          time: 'Yesterday',
          read: true
        }
      ]
    }
  };

  const text = labels[language as keyof typeof labels] || labels.fr;
  const notifications = text.notifications as unknown as Notification[];

  const notificationIcons = {
    info: <IoMdInformationCircle size={20} className="text-blue-500" />,
    success: <IoMdCheckmarkCircle size={20} className="text-green-500" />,
    warning: <IoMdWarning size={20} className="text-yellow-500" />,
    error: <IoMdAlert size={20} className="text-red-500" />
  };

  const notificationBackground = {
    info: 'bg-blue-50',
    success: 'bg-green-50',
    warning: 'bg-yellow-50',
    error: 'bg-red-50'
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-4 mb-4"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{text.title}</h3>
        <div className="flex space-x-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded"
          >
            {text.markAllRead}
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-50 rounded"
          >
            {text.clearAll}
          </motion.button>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          {text.emptyState}
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              variants={itemVariants}
              className={`rounded-lg p-3 ${notificationBackground[notification.type]} ${
                !notification.read ? 'border-l-4 border-blue-500' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex space-x-2">
                  <div className="mt-0.5">{notificationIcons[notification.type]}</div>
                  <div>
                    <div className="font-medium">{notification.title}</div>
                    <div className="text-sm text-gray-600">{notification.message}</div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">{notification.time}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-xs text-blue-600"
                      >
                        {text.readMore}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default NotificationsPanel;
