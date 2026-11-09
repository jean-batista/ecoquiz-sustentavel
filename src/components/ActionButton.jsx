export const ActionButton = ({
  onClick,
  variant = 'primary',
  icon: Icon,
  children,
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-3 px-8 py-4 font-bold text-lg rounded-2xl transition-all cursor-pointer';

  const variants = {
    primary:
      'bg-emerald-500 text-white shadow-[0_8px_0_0_#047857] hover:bg-emerald-400 hover:shadow-[0_4px_0_0_#047857] hover:translate-y-1 active:shadow-none active:translate-y-2',
    secondary:
      'bg-slate-200 text-slate-700 shadow-[0_8px_0_0_#cbd5e1] hover:bg-slate-100 hover:shadow-[0_4px_0_0_#cbd5e1] hover:translate-y-1 active:shadow-none active:translate-y-2',
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]}`}>
      {Icon && <Icon className='w-5 h-5' />}
      <span>{children}</span>
    </button>
  );
};
