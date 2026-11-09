export const DefaultButton = ({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'dark' | 'danger' | 'warning'
  size = 'md', // 'sm' | 'md' | 'lg' | 'full'
  icon: Icon,
  disabled = false,
  type = 'button',
  className = '',
}) => {
  // Base visual tátil 3D e transições
  const baseStyles =
    'inline-flex items-center justify-center gap-3 font-bold rounded-2xl transition-all cursor-pointer select-none active:translate-y-1 active:shadow-none';

  // Dicionário de variantes de cores (3D Shadow com Tailwind estático)
  const variants = {
    primary:
      'bg-emerald-500 text-white shadow-[0_6px_0_0_#047857] hover:bg-emerald-400 hover:shadow-[0_4px_0_0_#047857]',
    secondary:
      'bg-slate-200 text-slate-700 shadow-[0_6px_0_0_#cbd5e1] hover:bg-slate-100 hover:shadow-[0_4px_0_0_#cbd5e1]',
    dark: 'bg-slate-800 text-white shadow-[0_6px_0_0_#1e293b] hover:bg-slate-700 hover:shadow-[0_4px_0_0_#1e293b]',
    danger:
      'bg-rose-500 text-white shadow-[0_6px_0_0_#be123c] hover:bg-rose-400 hover:shadow-[0_4px_0_0_#be123c]',
    warning:
      'bg-amber-500 text-white shadow-[0_6px_0_0_#b45309] hover:bg-amber-400 hover:shadow-[0_4px_0_0_#b45309]',
  };

  // Dicionário de tamanhos
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3.5 text-base',
    lg: 'px-8 py-4 text-lg',
    full: 'w-full py-3.5 text-base',
  };

  // Estado desabilitado
  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed shadow-none hover:bg-opacity-100 hover:shadow-none active:translate-y-0'
    : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${
        sizes[size]
      } ${disabledStyles} ${className}`}
    >
      {Icon && <Icon className='w-5 h-5 shrink-0' />}
      <span>{children}</span>
    </button>
  );
};
