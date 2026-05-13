import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

const studentLinks = [
  { to: '/student',      icon: '🏠', label: 'Dashboard',   glow: 'rgba(196,181,253,0.4)' },
  { to: '/leaderboard',  icon: '🏆', label: 'Leaderboard', glow: 'rgba(252,211,77,0.4)'  },
  { to: '/study-room',   icon: '🔮', label: 'Study Room',  glow: 'rgba(103,232,249,0.4)' },
];

const teacherLinks = [
  { to: '/teacher',     icon: '🏠', label: 'Dashboard',   glow: 'rgba(196,181,253,0.4)' },
  { to: '/leaderboard', icon: '🏆', label: 'Leaderboard', glow: 'rgba(252,211,77,0.4)'  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const links = user?.role === 'teacher' ? teacherLinks : studentLinks;

  return (
    <motion.aside
      className="hidden lg:flex flex-col relative overflow-hidden border-r border-white/30 h-screen sticky top-0 shrink-0"
      animate={{ width: collapsed ? 72 : 230 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(245,240,255,0.8) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      {/* Background shimmer streak */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[200%] h-12 opacity-20"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(196,181,253,0.6), transparent)',
            top: '30%',
            left: '-100%',
          }}
          animate={{ left: ['−100%', '100%'] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
        />
      </div>

      {/* Logo area */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-white/30">
        <motion.span
          className="text-xl shrink-0"
          animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 5 }}
        >✨</motion.span>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              className="font-cinzel text-base font-bold text-guild-dark whitespace-nowrap"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              Eldoria
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link key={link.to} to={link.to}>
              <motion.div
                className="relative flex items-center gap-3 px-3 py-3 rounded-2xl transition-colors duration-200 overflow-hidden"
                style={{
                  background: isActive
                    ? `linear-gradient(135deg, rgba(196,181,253,0.25), rgba(103,232,249,0.15))`
                    : 'transparent',
                  color: isActive ? '#1C1A2E' : '#8B87B8',
                }}
                whileHover={{
                  background: 'rgba(196,181,253,0.12)',
                  color: '#1C1A2E',
                }}
                title={collapsed ? link.label : undefined}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                    style={{ background: 'linear-gradient(180deg, #C4B5FD, #67E8F9)' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}

                {/* Icon with glow on active */}
                <span
                  className="text-xl shrink-0 relative z-10"
                  style={isActive ? { filter: `drop-shadow(0 0 8px ${link.glow})` } : {}}
                >
                  {link.icon}
                </span>

                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="font-dm text-sm font-medium whitespace-nowrap relative z-10"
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

      {/* Collapse toggle */}
      <div className="px-3 pb-4">
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl font-dm text-sm text-guild-light transition-colors duration-200 border border-transparent"
          whileHover={{
            background: 'rgba(196,181,253,0.15)',
            color: '#4A4580',
            borderColor: 'rgba(196,181,253,0.3)',
          }}
          aria-label="Toggle sidebar"
        >
          <motion.span animate={{ rotate: collapsed ? 0 : 180 }} transition={{ duration: 0.3 }}>
            ›
          </motion.span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  );
}
