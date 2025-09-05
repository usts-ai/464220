import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { IoMdTrendingUp, IoMdCalendar, IoMdTime } from 'react-icons/io';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

interface StatisticsPanelProps {
  language: string;
}

const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ language }) => {
  const labels = {
    fr: {
      title: 'Statistiques',
      usageTitle: 'Utilisation hebdomadaire',
      performanceTitle: 'Performance du moulin',
      grainTypes: 'Types de céréales',
      hours: 'Heures',
      efficiency: 'Efficacité',
      mon: 'Lun',
      tue: 'Mar',
      wed: 'Mer',
      thu: 'Jeu',
      fri: 'Ven',
      sat: 'Sam',
      sun: 'Dim',
      millet: 'Mil',
      corn: 'Maïs',
      wheat: 'Blé',
      rice: 'Riz',
      total: 'Total',
      kgProcessed: 'kg traités',
      avgDuration: 'Durée moyenne',
      minPerKg: 'min/kg',
    },
    wol: {
      title: 'Limbax yi',
      usageTitle: 'Jëfandikoo ayu-juma',
      performanceTitle: 'Doxinu moulin bi',
      grainTypes: 'Xeetu pepp yi',
      hours: 'Waxtu yi',
      efficiency: 'Njariñ li',
      mon: 'Alt',
      tue: 'Tal',
      wed: 'Alr',
      thu: 'Alx',
      fri: 'Alj',
      sat: 'Ase',
      sun: 'Dib',
      millet: 'Dugub',
      corn: 'Mbool',
      wheat: 'Blé',
      rice: 'Ceeb',
      total: 'Lëpëp',
      kgProcessed: 'kg yu jekk',
      avgDuration: 'Diiru bi ci xaaju bi',
      minPerKg: 'min/kg',
    },
    en: {
      title: 'Statistics',
      usageTitle: 'Weekly Usage',
      performanceTitle: 'Mill Performance',
      grainTypes: 'Grain Types',
      hours: 'Hours',
      efficiency: 'Efficiency',
      mon: 'Mon',
      tue: 'Tue',
      wed: 'Wed',
      thu: 'Thu',
      fri: 'Fri',
      sat: 'Sat',
      sun: 'Sun',
      millet: 'Millet',
      corn: 'Corn',
      wheat: 'Wheat',
      rice: 'Rice',
      total: 'Total',
      kgProcessed: 'kg processed',
      avgDuration: 'Average duration',
      minPerKg: 'min/kg',
    }
  };

  const text = labels[language as keyof typeof labels] || labels.fr;

  // Données hebdomadaires d'utilisation
  const usageData = {
    labels: [text.mon, text.tue, text.wed, text.thu, text.fri, text.sat, text.sun],
    datasets: [
      {
        label: text.hours,
        data: [2.5, 3.1, 0.8, 4.2, 2.9, 5.1, 1.2],
        borderColor: 'rgba(0, 123, 255, 1)',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Options du graphique d'utilisation
  const usageOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 6,
      },
    },
  };

  // Données de performance par type de céréale
  const performanceData = {
    labels: [text.millet, text.corn, text.wheat, text.rice],
    datasets: [
      {
        label: text.efficiency,
        data: [85, 78, 92, 88],
        backgroundColor: ['rgba(54, 162, 235, 0.7)', 'rgba(255, 206, 86, 0.7)', 'rgba(75, 192, 192, 0.7)', 'rgba(153, 102, 255, 0.7)'],
        borderColor: ['rgba(54, 162, 235, 1)', 'rgba(255, 206, 86, 1)', 'rgba(75, 192, 192, 1)', 'rgba(153, 102, 255, 1)'],
        borderWidth: 1,
      },
    ],
  };

  // Options du graphique de performance
  const performanceOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-4 mb-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">{text.title}</h3>
        <div className="flex space-x-2">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-blue-100 text-blue-600 rounded-full"
          >
            <IoMdCalendar />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-gray-100 text-gray-600 rounded-full"
          >
            <IoMdTime />
          </motion.button>
        </div>
      </div>

      <motion.div
        variants={itemVariants} 
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium">{text.usageTitle}</h4>
          <div className="flex items-center text-green-600 text-sm font-medium">
            <IoMdTrendingUp />
            <span className="ml-1">+12.5%</span>
          </div>
        </div>
        <div className="h-48">
          <Line data={usageData} options={usageOptions} />
        </div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="mb-6"
      >
        <h4 className="text-sm font-medium mb-3">{text.performanceTitle}</h4>
        <div className="h-48">
          <Bar data={performanceData} options={performanceOptions} />
        </div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-3 gap-4 mt-6 text-center"
      >
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">{text.total}</p>
          <p className="text-xl font-bold text-blue-700">284</p>
          <p className="text-xs">{text.kgProcessed}</p>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">{text.avgDuration}</p>
          <p className="text-xl font-bold text-green-700">3.2</p>
          <p className="text-xs">{text.minPerKg}</p>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">{text.efficiency}</p>
          <p className="text-xl font-bold text-purple-700">86%</p>
          <p className="text-xs">{text.millet}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StatisticsPanel;
