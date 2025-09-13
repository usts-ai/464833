import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaArrowRight } from 'react-icons/fa';

const FeaturedBook: React.FC = () => {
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
      className="bg-white rounded-xl shadow-md overflow-hidden mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="md:flex">
        <div className="md:w-1/3 relative overflow-hidden">
          <motion.img
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            alt="Livre de Frank Amye"
            className="h-full w-full object-cover object-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 text-sm font-semibold">
            Nouveau
          </div>
        </div>
        <div className="p-6 md:w-2/3">
          <motion.div variants={itemVariants}>
            <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold mb-1">
              Livre en promotion
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">L'Art de l'Écriture Moderne</h2>
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>
              <span className="ml-2 text-gray-600 text-sm">215 avis</span>
            </div>
            <p className="text-gray-600 mb-4">
              Le dernier ouvrage de Frank Amye explore les techniques d'écriture moderne adaptées à l'ère numérique. Découvrez comment captiver vos lecteurs dès les premières lignes et construire une narration qui résonne dans notre monde hyperconnecté.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div className="mb-4 sm:mb-0">
              <span className="text-gray-500 text-sm line-through mr-2">29,99€</span>
              <span className="text-xl font-bold text-gray-900">24,99€</span>
            </div>
            <div className="flex space-x-3">
              <motion.button 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Voir sur Amazon</span>
                <FaArrowRight className="ml-2" />
              </motion.button>
              <motion.button 
                className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Promouvoir
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="mt-6">
            <h3 className="font-semibold text-gray-800 mb-2">Performance marketing</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-gray-900">154</div>
                <div className="text-xs text-gray-500">Ventes via ads</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-gray-900">23.4%</div>
                <div className="text-xs text-gray-500">Taux de conversion</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-gray-900">5.7x</div>
                <div className="text-xs text-gray-500">ROI</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedBook;
