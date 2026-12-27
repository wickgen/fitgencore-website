import { Link } from 'react-router-dom';

export default function Button({ children, to, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) {
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold uppercase tracking-wider text-xs px-6 py-3 rounded-full transition-all duration-300 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.02] border border-white active:scale-[0.98]',
    secondary: 'bg-zinc-900 text-white border border-zinc-700 hover:bg-zinc-800 hover:border-zinc-500 hover:scale-[1.02] active:scale-[0.98]',
    outline: 'bg-transparent text-white border border-white/35 hover:border-white hover:bg-white hover:text-black hover:scale-[1.02] active:scale-[0.98]',
    ghost: 'bg-transparent text-white hover:bg-white/10 active:bg-white/15'
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles} disabled={disabled}>
      {children}
    </button>
  );
}
