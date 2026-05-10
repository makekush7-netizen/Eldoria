import { motion } from 'framer-motion';
import Navbar from './Navbar';

export default function PageWrapper({ children, className = '', withSidebar = false }) {
  return (
    <div className="page-bg">
      <Navbar />
      <motion.main
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
    </div>
  );
}
