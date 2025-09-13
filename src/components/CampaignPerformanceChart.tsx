import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const CampaignPerformanceChart: React.FC = () => {
  const [activeTimeframe, setActiveTimeframe] = useState('month');
  const [chartType, setChartType] = useState('line');
  
  // Données mockées pour les performances des campagnes
  const monthData = [
    { name: '1 Sep', facebook: 4000, instagram: 2400 },
    { name: '5 Sep', facebook: 3000, instagram: 1398 },
    { name: '10 Sep', facebook: 2000, instagram: 9800 },
    { name: '15 Sep', facebook: 2780, instagram: 3908 },
    { name: '20 Sep', facebook: 1890, instagram: 4800 },
    { name: '25 Sep', facebook: 2390, instagram: 3800 },
    { name: '30 Sep', facebook: 3490, instagram: 4300 },
  ];
  
  const weekData = [
    { name: 'Lun', facebook: 2000, instagram: 1200 },
    { name: 'Mar', facebook: 3500, instagram: 2100 },
    { name: 'Mer', facebook: 3200, instagram: 2800 },
    { name: 'Jeu', facebook: 4100, instagram: 3100 },
    { name: 'Ven', facebook: 3800, instagram: 2700 },
    { name: 'Sam', facebook: 3000, instagram: 3500 },
    { name: 'Dim', facebook: 2700, instagram: 3200 },
  ];
  
  const yearData = [
    { name: 'Jan', facebook: 15000, instagram: 12000 },
    { name: 'Fév', facebook: 21000, instagram: 14000 },
    { name: 'Mar', facebook: 19000, instagram: 17500 },
    { name: 'Avr', facebook: 25000, instagram: 19000 },
    { name: 'Mai', facebook: 30000, instagram: 22000 },
    { name: 'Juin', facebook: 27000, instagram: 24500 },
    { name: 'Juil', facebook: 35000, instagram: 28000 },
    { name: 'Août', facebook: 32000, instagram: 30000 },
    { name: 'Sep', facebook: 40000, instagram: 34000 },
    { name: 'Oct', facebook: 37000, instagram: 32000 },
    { name: 'Nov', facebook: 42000, instagram: 36000 },
    { name: 'Déc', facebook: 48000, instagram: 40000 },
  ];
  
  const getActiveData = () => {
    switch (activeTimeframe) {
      case 'week':
        return weekData;
      case 'month':
        return monthData;
      case 'year':
        return yearData;
      default:
        return monthData;
    }
  };

  const timeframeOptions = [
    { id: 'week', label: 'Semaine' },
    { id: 'month', label: 'Mois' },
    { id: 'year', label: 'Année' },
  ];

  const chartOptions = [
    { id: 'line', label: 'Ligne' },
    { id: 'area', label: 'Surface' },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-3 sm:mb-0">Performance des Campagnes</h2>
        
        <div className="flex flex-wrap gap-3">
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            {chartOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setChartType(option.id)}
                className={`px-3 py-1 text-sm font-medium transition-all ${
                  chartType === option.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            {timeframeOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setActiveTimeframe(option.id)}
                className={`px-3 py-1 text-sm font-medium transition-all ${
                  activeTimeframe === option.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={getActiveData()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', 
                  borderRadius: '8px',
                  padding: '10px'
                }} 
              />
              <Legend verticalAlign="top" height={36} />
              <Line 
                type="monotone" 
                dataKey="facebook" 
                stroke="#0D47A1" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1500}
              />
              <Line 
                type="monotone" 
                dataKey="instagram" 
                stroke="#7B1FA2" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1500}
              />
            </LineChart>
          ) : (
            <AreaChart data={getActiveData()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <defs>
                <linearGradient id="colorFacebook" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D47A1" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0D47A1" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorInstagram" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7B1FA2" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#7B1FA2" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', 
                  borderRadius: '8px',
                  padding: '10px'
                }} 
              />
              <Legend verticalAlign="top" height={36} />
              <Area 
                type="monotone" 
                dataKey="facebook" 
                stroke="#0D47A1" 
                fillOpacity={1} 
                fill="url(#colorFacebook)" 
                animationDuration={1500}
              />
              <Area 
                type="monotone" 
                dataKey="instagram" 
                stroke="#7B1FA2" 
                fillOpacity={1}
                fill="url(#colorInstagram)"
                animationDuration={1500}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center mt-4">
        <div className="flex items-center space-x-5">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-[#0D47A1] mr-2"></div>
            <span className="text-sm text-gray-600">Facebook Ads</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-[#7B1FA2] mr-2"></div>
            <span className="text-sm text-gray-600">Instagram Ads</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CampaignPerformanceChart;
