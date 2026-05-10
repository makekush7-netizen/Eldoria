import { motion } from 'framer-motion';

const variants = {
  primary: 'btn-primary',
  gold: 'btn-gold',
  ghost: 'btn-ghost',
};

export default function AuraButton({ children, variant = 'primary', className = '', onClick, type = 'button', disabled = false, ...props }) {
  return (
    <motion.button
      type={type}
      className={`${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
