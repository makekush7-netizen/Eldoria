import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

const studentLinks = [
  { to: '/student', icon: '🏠', label: 'Dashboard' },
  { to: '/leaderboard', icon: '🏆', label: 'Leaderboard' },
  { to: '/study-room', icon: '🔮', label: 'Study Room' },
];

const teacherLinks = [
  { to: '/teacher', icon: '🏠', label: 'Dashboard' },
  { to: '/leaderboard', icon: '🏆', label: 'Leaderboard' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const links = user?.role === 'teacher' ? teacherLinks : studentLinks;

  return (
    <motion.aside
      className="hidden lg:flex flex-col bg-white/60 backdrop-blur-md border-r border-white/40 h-screen sticky top-0"
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="m-4 p-2 rounded-xl hover:bg-aura-lavender/10 text-guild-light hover:text-guild-mid transition-colors self-end"
        aria-label="Toggle sidebar"
      >
        {collapsed ? '→' : '←'}
      </button>

      <nav className="flex flex-col gap-1 px-3">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link key={link.to} to={link.to}>
              <motion.div
                className={`flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? 'bg-aura-lavender/20 text-guild-dark'
                    : 'text-guild-light hover:bg-white/60 hover:text-guild-dark'
                }`}
              >
                <span className="text-xl shrink-0">{link.icon}</span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="font-dm text-sm font-medium whitespace-nowrap"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {link.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
}
