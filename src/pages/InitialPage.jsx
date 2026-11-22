import { LeafIcon, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DefaultButton } from '../components/DefaultButton';
import { playClick } from '../utils/soundEffects';

export const InitialPage = () => {
  const navigate = useNavigate();

  // O primeiro clique aqui também libera o contexto de áudio do navegador
  const handleStart = () => {
    playClick();
    navigate('/equipes');
  };

  return (
    <main
      id='screen-home'
      className='screen active glass-panel rounded-3xl p-8 md:p-14 max-w-3xl w-full text-center relative z-10 
      flex-col items-center'
    >
      <div
        className='inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full 
      font-semibold text-sm mb-6 shadow-sm border border-emerald-200'
      >
        <LeafIcon />
        <span>ODS 12 • Consumo e Produção Responsáveis</span>
      </div>

      <h1 className='text-4xl md:text-6xl font-black text-slate-800 leading-tight mb-4 tracking-tight'>
        EcoQuiz <br />
        <span className='text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500'>
          Sustentável
        </span>
      </h1>

      <p className='text-slate-600 text-lg md:text-xl font-medium mb-10 max-w-xl mx-auto leading-relaxed'>
        Prepare sua equipe! Testem seus conhecimentos sobre reciclagem e consumo
        consciente neste desafio interativo.
      </p>

      <DefaultButton
        variant='primary'
        size='lg'
        icon={Play}
        onClick={handleStart}
      >
        Iniciar Quiz
      </DefaultButton>
    </main>
  );
};
