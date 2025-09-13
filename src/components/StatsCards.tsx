import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaUsers, FaShoppingCart, FaExchangeAlt } from 'react-icons/fa';

const StatsCards: React.FC = () => {
  const stats = [
    {
      id: 1,
      title: 'Impressions',
      value: '125,932',
      change: '+24%',
      isPositive: true,
      icon: <FaEye />,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600',
      description: 'sur 30 jours'
    },
    {
      id: 2,
      title: 'Nouveaux abonnés',
      value: '1,204',
      change: '+12%',
      isPositive: true,
      icon: <FaUsers />,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600',
      description: 'sur 30 jours'
    },
    {
      id: 3,
      title: 'Ventes de livres',
      value: '384',
      change: '+18%',
      isPositive: true,
      icon: <FaShoppingCart />,
      color: 'bg-gradient-to-r from-green-500 to-green-600',
      description: 'sur 30 jours'
    },
    {
      id: 4,
      title: 'Taux de conversion',
      value: '3.2%',
      change: '-0.5%',
      isPositive: false,
      icon: <FaExchangeAlt />,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600',
      description: 'sur 30 jours'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.id}
          className="bg-white rounded-xl shadow-md overflow-hidden"
          variants={itemVariants}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
          <div className={`${stat.color} p-4 flex justify-between items-center text-white`}>
            <h3 className="text-lg font-semibold">{stat.title}</h3>
            <span className="text-2xl">{stat.icon}</span>
          </div>
          <div className="p-4">
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
              <span className={`ml-2 text-sm font-medium ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-1 text-sm text-gray-500">{stat.description}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StatsCards;
