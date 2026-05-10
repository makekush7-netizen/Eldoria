import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = false, onClick, ...props }) {
  return (
    <motion.div
      className={`glass-card p-8 ${hover ? 'cursor-pointer hover:shadow-[0_12px_40px_rgba(196,181,253,0.35)] hover:-translate-y-1 transition-all duration-300' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
