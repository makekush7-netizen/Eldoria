import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import GlassCard from '../components/ui/GlassCard';
import AuraButton from '../components/ui/AuraButton';

export default function Login() {
  const { login, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form.email, form.password);
    if (result.success) {
      navigate(result.role === 'teacher' ? '/teacher' : '/student');
    }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="blob w-80 h-80 bg-aura-lavender top-[-60px] left-[-60px] animate-float" />
      <div className="blob w-64 h-64 bg-aura-mint bottom-[-40px] right-[-40px] animate-float-slow" />

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard>
          {/* Logo */}
          <div className="text-center mb-8">
            <span className="text-4xl">✨</span>
            <h1 className="font-cinzel text-2xl font-black text-guild-dark mt-2">Eldoria</h1>
            <p className="font-dm text-sm text-guild-light mt-1">Welcome back, Apprentice</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Email</label>
              <input
                id="login-email"
                type="email"
                className="aura-input"
                placeholder="kush@aitr.ac.in"
                value={form.email}
                onChange={(e) => { setForm({ ...form, email: e.target.value }); clearError(); }}
                required
              />
            </div>
            <div>
              <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Password</label>
              <input
                id="login-password"
                type="password"
                className="aura-input"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => { setForm({ ...form, password: e.target.value }); clearError(); }}
                required
              />
            </div>

            {error && (
              <motion.p
                className="text-aura-rose text-sm font-dm bg-aura-rose/10 rounded-xl px-4 py-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.p>
            )}

            <AuraButton type="submit" disabled={isLoading} className="w-full justify-center !block text-center mt-2">
              {isLoading ? 'Entering...' : 'Enter the Academy'}
            </AuraButton>
          </form>

          <p className="text-center font-dm text-sm text-guild-light mt-6">
            New here?{' '}
            <Link to="/register" className="text-guild-mid font-medium hover:text-guild-dark transition-colors">
              Join Eldoria →
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
