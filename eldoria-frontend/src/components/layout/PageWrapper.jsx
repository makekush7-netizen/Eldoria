import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';

export default function PageWrapper({ children, className = '', withSidebar }) {
  const { isAuthenticated } = useAuth();
  const showSidebar = withSidebar !== false && isAuthenticated;

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'linear-gradient(135deg, #f5f0ff 0%, #fff8e7 55%, #eafff8 100%)',
      }}
    >
      {showSidebar ? (
        /* ── Sidebar layout ── */
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-y-auto">
            <Navbar />
            <motion.main
              className={`flex-1 px-6 lg:px-8 py-8 max-w-6xl w-full mx-auto ${className}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {/* Subtle magic orb decorations for dashboard */}
              <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: 380, height: 380,
                    background: 'radial-gradient(circle, rgba(196,181,253,0.18) 0%, transparent 70%)',
                    top: '-80px', right: '10%',
                  }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: 280, height: 280,
                    background: 'radial-gradient(circle, rgba(110,231,183,0.12) 0%, transparent 70%)',
                    bottom: '10%', left: '20%',
                  }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
                />
              </div>
              {children}
            </motion.main>
          </div>
        </div>
      ) : (
        /* ── No sidebar layout (login/register etc.) ── */
        <div className="flex flex-col min-h-screen">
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
      )}
    </div>
  );
}
