import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaChartBar, 
  FaUsers, 
  FaBullhorn, 
  FaBook, 
  FaChartLine, 
  FaCog, 
  FaBars, 
  FaTimes 
} from 'react-icons/fa';

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, setActiveItem }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', title: 'Tableau de bord', icon: <FaChartBar /> },
    { id: 'audiences', title: 'Audiences', icon: <FaUsers /> },
    { id: 'campaigns', title: 'Campagnes', icon: <FaBullhorn /> },
    { id: 'bookPromo', title: 'Promo du livre', icon: <FaBook /> },
    { id: 'analytics', title: 'Analytiques', icon: <FaChartLine /> },
    { id: 'settings', title: 'Paramètres', icon: <FaCog /> },
  ];

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={toggleMobileMenu}
          className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-md text-white shadow-lg"
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      <motion.div 
        className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: mobileOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ pointerEvents: mobileOpen ? 'auto' : 'none' }}
      >
        <motion.div
          className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-[#002D62] to-[#0D47A1] text-white p-5 shadow-2xl overflow-y-auto"
          initial={{ x: "-100%" }}
          animate={{ x: mobileOpen ? 0 : "-100%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-bold">Frank Amye</h2>
            <button onClick={toggleMobileMenu} className="text-white">
              <FaTimes />
            </button>
          </div>
          
          <div className="space-y-2">
            {menuItems.map((item) => (
              <motion.div
                key={item.id}
                onClick={() => {
                  setActiveItem(item.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                  activeItem === item.id
                    ? 'bg-white text-[#002D62] shadow-md'
                    : 'text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                <span className="font-medium">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Desktop Sidebar */}
      <motion.div 
        className="hidden lg:block fixed inset-y-0 left-0 z-40 w-20 bg-gradient-to-b from-[#002D62] to-[#0D47A1] text-white py-5 shadow-2xl overflow-hidden transition-all duration-300 ease-in-out"
        animate={{ width: collapsed ? 80 : 240 }}
      >
        <div className="flex justify-between items-center px-5 mb-10">
          {!collapsed && <h2 className="text-xl font-bold">Frank Amye</h2>}
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="text-white p-2 rounded-full hover:bg-white/10 transition-all"
          >
            {collapsed ? <FaBars /> : <FaTimes />}
          </button>
        </div>
        
        <div className="space-y-2 px-3">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                activeItem === item.id
                  ? 'bg-white text-[#002D62] shadow-md'
                  : 'text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className={`text-lg ${!collapsed ? 'mr-3' : 'mx-auto'}`}>{item.icon}</span>
              {!collapsed && <span className="font-medium">{item.title}</span>}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
