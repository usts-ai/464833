import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';

const Header: React.FC = () => {
  const [notifications, setNotifications] = useState(3);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Animation variants
  const notificationVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    pulse: { 
      scale: [1, 1.2, 1], 
      transition: { 
        duration: 0.5,
        repeat: 2,
        repeatType: "reverse" as const
      }
    }
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const searchVariants = {
    closed: { width: "40px", borderRadius: "50%" },
    open: { width: "100%", borderRadius: "8px", transition: { type: "spring", stiffness: 500, damping: 30 } }
  };

  // Sample mock notifications
  const notificationItems = [
    {
      id: 1,
      title: "Nouvelle campagne prête",
      message: "Votre campagne Instagram est prête à être lancée",
      time: "10 minutes"
    },
    {
      id: 2,
      title: "Performance en hausse",
      message: "Votre publicité Facebook dépasse les objectifs prévus",
      time: "1 heure"
    },
    {
      id: 3,
      title: "Nouvelle vente de livre",
      message: "3 nouveaux exemplaires vendus via la campagne A",
      time: "3 heures"
    }
  ];

  // Clear notification on dropdown open
  useEffect(() => {
    if (showDropdown) {
      const timer = setTimeout(() => {
        setNotifications(0);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showDropdown]);

  return (
    <header className="bg-white border-b border-gray-200 px-5 py-4 shadow-sm fixed top-0 right-0 left-0 z-30 lg:left-20">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <motion.div 
            className="relative"
            initial={searchActive ? "open" : "closed"}
            animate={searchActive ? "open" : "closed"}
            variants={searchVariants}
          >
            <div className={`flex items-center bg-gray-100 rounded-lg overflow-hidden ${searchActive ? 'pr-3' : ''}`}>
              <button 
                onClick={() => setSearchActive(!searchActive)}
                className="p-2 bg-gray-100 text-gray-600 hover:text-gray-900"
              >
                <FaSearch />
              </button>
              {searchActive && (
                <motion.input 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  type="text"
                  placeholder="Rechercher..."
                  className="bg-transparent border-none outline-none w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              )}
            </div>
          </motion.div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <motion.button
              className="p-2 bg-gray-100 rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-200 transition-all"
              onClick={() => setShowDropdown(!showDropdown)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial="initial"
              animate={notifications > 0 ? "animate" : ""}
              variants={notificationVariants}
              onHoverStart={() => notifications > 0 && notificationVariants.pulse}
            >
              <FaBell />
              {notifications > 0 && (
                <motion.span 
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 400,
                    damping: 10
                  }}
                >
                  {notifications}
                </motion.span>
              )}
            </motion.button>

            {showDropdown && (
              <motion.div
                className="absolute right-0 mt-2 w-80 bg-white shadow-xl rounded-lg overflow-hidden z-50"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={dropdownVariants}
              >
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3">
                  <h3 className="font-medium">Notifications</h3>
                </div>
                <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                  {notificationItems.map((item) => (
                    <motion.div 
                      key={item.id}
                      className="p-4 hover:bg-gray-50 cursor-pointer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: item.id * 0.1 }}
                      whileHover={{ backgroundColor: "#f9fafb" }}
                    >
                      <div className="flex justify-between">
                        <h4 className="font-medium text-gray-900">{item.title}</h4>
                        <span className="text-xs text-gray-500">Il y a {item.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{item.message}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="p-2 bg-gray-50 border-t border-gray-100 text-center">
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          <div className="flex items-center">
            <motion.div 
              className="flex items-center cursor-pointer"
              whileHover={{ scale: 1.03 }}
            >
              <div className="mr-2 text-right hidden sm:block">
                <div className="font-medium text-gray-900">Frank Amye</div>
                <div className="text-xs text-gray-500">Auteur</div>
              </div>
              <FaUserCircle className="text-3xl text-blue-600" />
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
