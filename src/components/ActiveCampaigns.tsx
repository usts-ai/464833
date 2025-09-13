import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaEllipsisH, FaPlay, FaPause, FaPen, FaTrash } from 'react-icons/fa';

const ActiveCampaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Promotion du nouveau livre',
      platform: 'facebook',
      budget: '500€',
      spent: '312€',
      status: 'active',
      performance: 'high',
      endDate: '30/10/2025',
      clicks: '3,245',
      impressions: '48,756'
    },
    {
      id: 2,
      name: 'Développement de l\'audience',
      platform: 'instagram',
      budget: '350€',
      spent: '217€',
      status: 'active',
      performance: 'medium',
      endDate: '25/10/2025',
      clicks: '2,120',
      impressions: '37,450'
    },
    {
      id: 3,
      name: 'Promotion de l\'auteur',
      platform: 'facebook',
      budget: '450€',
      spent: '450€',
      status: 'completed',
      performance: 'high',
      endDate: '10/09/2025',
      clicks: '4,578',
      impressions: '67,890'
    },
    {
      id: 4,
      name: 'Publicité ciblée lecteurs',
      platform: 'instagram',
      budget: '300€',
      spent: '124€',
      status: 'active',
      performance: 'low',
      endDate: '15/10/2025',
      clicks: '876',
      impressions: '21,340'
    }
  ]);

  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const toggleMenu = (id: number) => {
    if (activeMenu === id) {
      setActiveMenu(null);
    } else {
      setActiveMenu(id);
    }
  };

  const toggleCampaignStatus = (id: number) => {
    setCampaigns(campaigns.map(campaign => {
      if (campaign.id === id) {
        return {
          ...campaign,
          status: campaign.status === 'active' ? 'paused' : 'active'
        };
      }
      return campaign;
    }));
    setActiveMenu(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Actif</span>;
      case 'paused':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">En pause</span>;
      case 'completed':
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">Terminé</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  const getPerformanceIndicator = (performance: string) => {
    switch (performance) {
      case 'high':
        return <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-green-500 rounded-full" style={{ width: '80%' }}></div></div>;
      case 'medium':
        return <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-yellow-500 rounded-full" style={{ width: '60%' }}></div></div>;
      case 'low':
        return <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-red-500 rounded-full" style={{ width: '30%' }}></div></div>;
      default:
        return <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-gray-500 rounded-full" style={{ width: '50%' }}></div></div>;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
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
        <h2 className="text-lg font-bold text-gray-800">Campagnes Actives</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:opacity-90 transition-all text-sm font-medium">
          Nouvelle Campagne
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <th className="px-4 py-3 rounded-tl-lg">Campagne</th>
              <th className="px-4 py-3">Budget</th>
              <th className="hidden sm:table-cell px-4 py-3">Performance</th>
              <th className="hidden md:table-cell px-4 py-3">Clics / Impressions</th>
              <th className="hidden md:table-cell px-4 py-3">Date de fin</th>
              <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {campaigns.map((campaign) => (
              <motion.tr 
                key={campaign.id} 
                className="hover:bg-gray-50"
                variants={itemVariants}
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${
                      campaign.platform === 'facebook' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {campaign.platform === 'facebook' ? <FaFacebook /> : <FaInstagram />}
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{campaign.platform}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{campaign.spent} / {campaign.budget}</div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${(parseInt(campaign.spent) / parseInt(campaign.budget)) * 100}%` }}
                    ></div>
                  </div>
                </td>
                <td className="hidden sm:table-cell px-4 py-4 whitespace-nowrap">
                  <div className="mb-1">
                    {getPerformanceIndicator(campaign.performance)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {campaign.performance === 'high' ? 'Élevée' : campaign.performance === 'medium' ? 'Moyenne' : 'Faible'}
                  </div>
                </td>
                <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{campaign.clicks} clics</div>
                  <div className="text-xs text-gray-500">{campaign.impressions} impressions</div>
                </td>
                <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{campaign.endDate}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                  <div className="flex items-center justify-end">
                    {getStatusBadge(campaign.status)}
                    <button 
                      onClick={() => toggleMenu(campaign.id)}
                      className="ml-3 p-1 hover:bg-gray-200 rounded-full"
                    >
                      <FaEllipsisH className="text-gray-500" />
                    </button>
                  </div>
                  
                  {activeMenu === campaign.id && (
                    <motion.div 
                      className="absolute right-4 mt-2 w-48 bg-white rounded-md shadow-lg z-10 overflow-hidden"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.1 }}
                    >
                      <div className="py-1">
                        <button 
                          onClick={() => toggleCampaignStatus(campaign.id)} 
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {campaign.status === 'active' ? (
                            <>
                              <FaPause className="mr-3 text-yellow-500" /> 
                              <span>Mettre en pause</span>
                            </>
                          ) : (
                            <>
                              <FaPlay className="mr-3 text-green-500" /> 
                              <span>Activer</span>
                            </>
                          )}
                        </button>
                        <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <FaPen className="mr-3 text-blue-500" /> 
                          <span>Modifier</span>
                        </button>
                        <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <FaTrash className="mr-3 text-red-500" /> 
                          <span>Supprimer</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-center">
        <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
          Voir toutes les campagnes →
        </button>
      </div>
    </motion.div>
  );
};

export default ActiveCampaigns;
