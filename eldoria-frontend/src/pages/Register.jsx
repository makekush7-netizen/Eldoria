import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import GlassCard from '../components/ui/GlassCard';
import AuraButton from '../components/ui/AuraButton';

export default function Register() {
  const { register, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: searchParams.get('role') || 'student',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form.name, form.email, form.password, form.role);
    if (result.success) navigate('/login');
  };

  const setRole = (role) => setForm({ ...form, role });

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="blob w-72 h-72 bg-aura-gold top-[-40px] right-[-40px] animate-float" />
      <div className="blob w-96 h-96 bg-aura-lavender bottom-[-80px] left-[-60px] animate-float-slow" />

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard>
          <div className="text-center mb-6">
            <span className="text-4xl">🐉</span>
            <h1 className="font-cinzel text-2xl font-black text-guild-dark mt-2">Join Eldoria</h1>
            <p className="font-dm text-sm text-guild-light mt-1">Begin your journey</p>
          </div>

          {/* Role toggle */}
          <div className="flex bg-white/50 rounded-2xl p-1 mb-6 border border-white/40">
            {['student', 'teacher'].map((r) => (
              <button
                key={r}
                type="button"
                id={`role-${r}`}
                onClick={() => setRole(r)}
                className={`flex-1 py-2.5 rounded-xl font-dm text-sm font-semibold capitalize transition-all duration-200
                  ${form.role === r
                    ? 'bg-gradient-to-r from-aura-lavender to-guild-mid text-white shadow-glass'
                    : 'text-guild-light hover:text-guild-dark'}`}
              >
                {r === 'student' ? '⚡ Apprentice' : '🎓 Guild Master'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Full Name</label>
              <input id="reg-name" type="text" className="aura-input" placeholder="Kush Yadav"
                value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); clearError(); }} required />
            </div>
            <div>
              <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Email</label>
              <input id="reg-email" type="email" className="aura-input" placeholder="kush@aitr.ac.in"
                value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); clearError(); }} required />
            </div>
            <div>
              <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Password</label>
              <input id="reg-password" type="password" className="aura-input" placeholder="••••••••"
                value={form.password} onChange={(e) => { setForm({ ...form, password: e.target.value }); clearError(); }} required />
            </div>

            {error && (
              <motion.p className="text-aura-rose text-sm font-dm bg-aura-rose/10 rounded-xl px-4 py-2"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {error}
              </motion.p>
            )}

            <AuraButton type="submit" disabled={isLoading} className="w-full !block text-center mt-2">
              {isLoading ? 'Creating account...' : `Join as ${form.role === 'teacher' ? 'Guild Master' : 'Apprentice'}`}
            </AuraButton>
          </form>

          <p className="text-center font-dm text-sm text-guild-light mt-6">
            Already an Apprentice?{' '}
            <Link to="/login" className="text-guild-mid font-medium hover:text-guild-dark transition-colors">
              Login →
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
