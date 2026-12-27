import { Link } from 'react-router-dom';

export default function Button({ children, to, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) {
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold uppercase tracking-wider text-xs px-6 py-3 transition-all duration-300 select-none';
  
  const variants = {
    primary: 'bg-black text-white hover:bg-zinc-800 hover:scale-[1.02] border border-black active:scale-[0.98]',
    secondary: 'bg-zinc-100 text-black border border-zinc-200 hover:bg-zinc-200 hover:border-zinc-300 hover:scale-[1.02] active:scale-[0.98]',
    outline: 'bg-transparent text-black border border-black/20 hover:border-black hover:bg-black hover:text-white hover:scale-[1.02] active:scale-[0.98]',
    ghost: 'bg-transparent text-black hover:bg-black/5 active:bg-black/10'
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
