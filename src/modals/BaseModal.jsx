import { DefaultButton } from '../components/DefaultButton';

export const BaseModal = ({
  icon,
  title,
  children,
  badge,
  buttonText = 'Continuar',
  onConfirm,
}) => {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in'>
      <div className='bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl border border-slate-100 flex flex-col items-center gap-4'>
        {/* Ícone Dinâmico */}
        {icon}

        {/* Título e Conteúdo */}
        <div className='flex flex-col items-center gap-2'>
          <h3 className='text-2xl font-black text-slate-800'>{title}</h3>
          <div className='text-slate-600 text-sm md:text-base leading-relaxed'>
            {children}
          </div>
        </div>

        {/* Badge de Pontuação (Opcional) */}
        {badge && (
          <span
            className={`px-4 py-1.5 font-bold text-sm rounded-full ${badge.className}`}
          >
            {badge.text}
          </span>
        )}

        {/* Botão de Ação Único */}
        <DefaultButton
          variant='dark'
          size='full'
          onClick={onConfirm}
          className='mt-2'
        >
          {buttonText}
        </DefaultButton>
      </div>
    </div>
  );
};
