import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaChartPie, FaUsers, FaUserFriends } from 'react-icons/fa';

const MarketingInsights: React.FC = () => {
  const insights = [
    {
      id: 1,
      title: 'Tendance des ventes',
      icon: <FaBookOpen />,
      color: 'bg-blue-100 text-blue-600',
      stats: '+28% ce mois',
      description: 'Les ventes ont augmenté grâce à la campagne "Promotion du nouveau livre"'
    },
    {
      id: 2,
      title: 'Public cible',
      icon: <FaUsers />,
      color: 'bg-purple-100 text-purple-600',
      stats: 'Femmes 25-45 ans',
      description: 'Ce segment montre le plus d\'engagement avec votre contenu'
    },
    {
      id: 3,
      title: 'ROI des campagnes',
      icon: <FaChartPie />,
      color: 'bg-green-100 text-green-600',
      stats: '324% sur Facebook',
      description: 'Votre investissement publicitaire est 3,2 fois plus rentable sur Facebook'
    },
    {
      id: 4,
      title: 'Taux d\'engagement',
      icon: <FaUserFriends />,
      color: 'bg-orange-100 text-orange-600',
      stats: '5,7% (↑1,2%)',
      description: 'L\'engagement a augmenté depuis l\'ajout des vidéos promotionnelles'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 20
      }
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-5 mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800">Tendances et Insights</h2>
        <div className="relative">
          <select 
            className="appearance-none bg-gray-100 border border-gray-200 text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-gray-500 text-sm"
          >
            <option>Tous les canaux</option>
            <option>Facebook</option>
            <option>Instagram</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {insights.map((insight) => (
          <motion.div
            key={insight.id}
            className="border border-gray-200 rounded-lg p-4 flex items-start hover:border-blue-300 hover:shadow-md transition-all"
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className={`${insight.color} p-3 rounded-lg`}>
              {insight.icon}
            </div>
            <div className="ml-4">
              <h3 className="text-base font-semibold text-gray-800">{insight.title}</h3>
              <div className="text-lg font-bold mt-1 text-gray-900">{insight.stats}</div>
              <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MarketingInsights;
