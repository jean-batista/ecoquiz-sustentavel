import { Check, FastForward, X } from 'lucide-react';
import { BaseModal } from './BaseModal';

export const GameModal = ({ type, data, onConfirm }) => {
  if (!type || !data) return null;

  // Dicionário de configurações para cada estado do modal
  const modalTypes = {
    correct: {
      icon: (
        <div
          className='w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center text-3xl 
          font-bold shadow-lg shadow-emerald-500/30'
        >
          <Check className='w-10 h-10 stroke-3' />
        </div>
      ),
      title: 'Resposta Correta!',
      description: (
        <>
          A equipe <strong className='text-slate-800'>{data.teamName}</strong>{' '}
          acertou a alternativa{' '}
          <strong className='text-emerald-600'>{data.chosenLetter}</strong>.
        </>
      ),
      badge: {
        text: '+100 pontos',
        className: 'bg-emerald-100 text-emerald-700',
      },
    },

    incorrect: {
      icon: (
        <div
          className='w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center text-3xl 
          font-bold shadow-lg shadow-rose-500/30'
        >
          <X className='w-10 h-10 stroke-3' />
        </div>
      ),
      title: 'Resposta Incorreta!',
      description: (
        <>
          A equipe <strong className='text-slate-800'>{data.teamName}</strong>{' '}
          escolheu <strong>{data.chosenLetter}</strong>, mas a correta era a{' '}
          <strong className='text-emerald-600'>{data.correctAnswer}</strong>.
        </>
      ),
      badge: {
        text: '-150 pontos',
        className: 'bg-rose-100 text-rose-700',
      },
    },

    pass: {
      icon: (
        <div className='flex items-center justify-center text-amber-500 mb-1'>
          <FastForward className='w-16 h-16 fill-current' />
        </div>
      ),
      title: 'Pergunta Passada!',
      description: (
        <>
          A equipe <strong className='text-slate-800'>{data.oldTeam}</strong>{' '}
          passou a vez.
          <br />
          Agora é com a equipe{' '}
          <strong className='text-slate-800'>{data.nextTeam}</strong>!
        </>
      ),
      badge: null,
    },
  };

  const config = modalTypes[type];

  return (
    <BaseModal
      icon={config.icon}
      title={config.title}
      badge={config.badge}
      onConfirm={onConfirm}
    >
      {config.description}
    </BaseModal>
  );
};
