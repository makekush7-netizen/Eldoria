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
      className="sticky top-0 z-50 bg-cream-100/80 backdrop-blur-md border-b border-aura-lavender/20 px-6 py-3"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to={isAuthenticated ? dashboardPath : '/'} className="flex items-center gap-2 group">
          <span className="text-2xl">✨</span>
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
              <div className="hidden md:flex items-center gap-2 bg-white/60 rounded-full px-4 py-1.5 border border-white/40">
                <span className="text-sm font-dm font-medium text-guild-dark">{user?.name?.split(' ')[0]}</span>
                <span className="text-xs bg-aura-lavender/20 text-guild-mid px-2 py-0.5 rounded-full font-dm capitalize">
                  {user?.role}
                </span>
              </div>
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
  const isActive = current === to;
  return (
    <Link
      to={to}
      className={`font-dm text-sm font-medium transition-colors ${
        isActive ? 'text-guild-mid' : 'text-guild-light hover:text-guild-dark'
      }`}
    >
      {isActive && <span className="mr-1">✦</span>}
      {children}
    </Link>
  );
}
