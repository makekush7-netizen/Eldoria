import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import AuraButton from '../ui/AuraButton';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'teacher' ? '/teacher' : '/student';

  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-white/30 px-6 py-3"
      style={{
        background: 'rgba(255,255,255,0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 1px 0 rgba(196,181,253,0.15), 0 4px 24px rgba(196,181,253,0.06)',
      }}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to={isAuthenticated ? dashboardPath : '/'} className="flex items-center gap-2 group">
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 6 }}
          >✨</motion.span>
          <span className="font-cinzel text-lg font-bold text-guild-dark group-hover:text-guild-mid transition-colors">
            Eldoria
          </span>
        </Link>

        {/* Nav links */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-6">
            <NavLink to={dashboardPath} current={location.pathname}>Dashboard</NavLink>
            {user?.role === 'student' && (
              <>
                <NavLink to="/leaderboard" current={location.pathname}>Leaderboard</NavLink>
                <NavLink to="/study-room" current={location.pathname}>Study Room</NavLink>
              </>
            )}
            {user?.role === 'teacher' && (
              <NavLink to="/teacher" current={location.pathname}>My Courses</NavLink>
            )}
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <motion.div
                className="hidden md:flex items-center gap-2 rounded-full px-4 py-1.5 border"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  borderColor: 'rgba(196,181,253,0.3)',
                }}
                whileHover={{ borderColor: 'rgba(196,181,253,0.6)', boxShadow: '0 0 12px rgba(196,181,253,0.3)' }}
              >
                <span className="text-sm font-dm font-medium text-guild-dark">{user?.name?.split(' ')[0]}</span>
                <span className="text-xs bg-aura-lavender/20 text-guild-mid px-2 py-0.5 rounded-full font-dm capitalize">
                  {user?.role}
                </span>
              </motion.div>
              <AuraButton variant="ghost" onClick={handleLogout} className="text-sm !px-5 !py-2">
                Logout
              </AuraButton>
            </>
          ) : (
            <>
              <Link to="/login">
                <AuraButton variant="ghost" className="text-sm !px-5 !py-2">Login</AuraButton>
              </Link>
              <Link to="/register">
                <AuraButton variant="primary" className="text-sm !px-5 !py-2">Join Academy</AuraButton>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ to, children, current }) {
  const isActive = current === to || current.startsWith(to + '/');
  return (
    <Link
      to={to}
      className={`font-dm text-sm font-medium transition-all duration-200 relative pb-0.5 ${
        isActive ? 'text-guild-mid' : 'text-guild-light hover:text-guild-dark'
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="nav-active-dot"
          className="mr-1 text-aura-lavender"
        >✦</motion.span>
      )}
      {children}
      {isActive && (
        <motion.div
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
          style={{ background: 'linear-gradient(90deg, #C4B5FD, #67E8F9)' }}
        />
      )}
    </Link>
  );
}
