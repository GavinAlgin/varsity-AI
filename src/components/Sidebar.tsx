import { motion } from 'framer-motion';
import { useState } from 'react';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <motion.div
      className={`bg-gray-800 text-white h-screen w-64 p-4 fixed top-0 left-0 transform transition-transform duration-300 ease-in-out 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
    >
      {/* Logo */}
      <div className="flex justify-center items-center mb-8">
        <motion.div
          className="text-2xl font-semibold"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Logo
        </motion.div>
      </div>

      {/* Links */}
      <div className="flex flex-col gap-4 mb-8">
        <motion.a
          href="#home"
          className="hover:bg-gray-700 p-2 rounded"
          whileHover={{ scale: 1.05 }}
        >
          Home
        </motion.a>
        <motion.a
          href="#about"
          className="hover:bg-gray-700 p-2 rounded"
          whileHover={{ scale: 1.05 }}
        >
          About
        </motion.a>
        <motion.a
          href="#services"
          className="hover:bg-gray-700 p-2 rounded"
          whileHover={{ scale: 1.05 }}
        >
          Services
        </motion.a>
        <motion.a
          href="#contact"
          className="hover:bg-gray-700 p-2 rounded"
          whileHover={{ scale: 1.05 }}
        >
          Contact
        </motion.a>
      </div>

      {/* Support and Logout */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <motion.a
          href="#support"
          className="block hover:bg-gray-700 p-2 rounded mb-4"
          whileHover={{ scale: 1.05 }}
        >
          Support
        </motion.a>
        <motion.a
          href="#logout"
          className="block hover:bg-gray-700 p-2 rounded"
          whileHover={{ scale: 1.05 }}
        >
          Logout
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Sidebar;
