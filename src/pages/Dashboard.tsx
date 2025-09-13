import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatsCards from '../components/StatsCards';
import CampaignPerformanceChart from '../components/CampaignPerformanceChart';
import ActiveCampaigns from '../components/ActiveCampaigns';
import MarketingInsights from '../components/MarketingInsights';
import FeaturedBook from '../components/FeaturedBook';

const Dashboard: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  // Animation variants for page content
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      
      <motion.main 
        className="flex-1 p-4 sm:p-6 lg:p-8 pt-20 lg:ml-20"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
              <p className="mt-1 text-sm text-gray-500">Bienvenue Frank, voici un aperçu de vos campagnes publicitaires</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:opacity-90 transition-all text-sm font-medium">
                Exporter les rapports
              </button>
            </div>
          </div>

          <StatsCards />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <CampaignPerformanceChart />
            </div>
            <div className="lg:col-span-1">
              <FeaturedBook />
            </div>
          </div>
          
          <ActiveCampaigns />
          
          <MarketingInsights />
          
          <div className="bg-white rounded-xl shadow-md p-5 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800">Prochaines étapes recommandées</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <motion.div 
                className="p-4 border border-blue-100 bg-blue-50 rounded-lg"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <h3 className="font-semibold text-gray-800 mb-2">Optimiser la campagne "Développement de l'audience"</h3>
                <p className="text-sm text-gray-600">Cette campagne montre des signes de performance moyenne. Ajustez le ciblage pour améliorer le ROI.</p>
                <button className="mt-3 text-sm text-blue-600 font-medium">Optimiser maintenant →</button>
              </motion.div>
              <motion.div 
                className="p-4 border border-green-100 bg-green-50 rounded-lg"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <h3 className="font-semibold text-gray-800 mb-2">Créer une campagne pour les promotions d'automne</h3>
                <p className="text-sm text-gray-600">La période est idéale pour lancer une campagne promotionnelle ciblant les lecteurs en quête de nouveautés.</p>
                <button className="mt-3 text-sm text-blue-600 font-medium">Planifier maintenant →</button>
              </motion.div>
              <motion.div 
                className="p-4 border border-purple-100 bg-purple-50 rounded-lg"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <h3 className="font-semibold text-gray-800 mb-2">Analyser les performances par région</h3>
                <p className="text-sm text-gray-600">Découvrez dans quelles régions votre livre performe le mieux pour mieux cibler vos futures campagnes.</p>
                <button className="mt-3 text-sm text-blue-600 font-medium">Voir l'analyse →</button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
};

export default Dashboard;
