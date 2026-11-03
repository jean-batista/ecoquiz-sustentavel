import { LeafIcon, Play, PlayIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const InitialPage = () => {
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

      <NavLink
        to={'/equipes'}
        className='group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 
      text-white font-bold text-xl md:text-2xl rounded-full shadow-[0_10px_0_0_#047857] 
      hover:bg-emerald-400 hover:shadow-[0_6px_0_0_#047857] hover:translate-y-1 transition-all active:shadow-none 
        active:translate-y-2 w-full md:w-auto cursor-pointer'
      >
        <span>Iniciar o Jogo</span>
        <Play />
      </NavLink>
    </main>
  );
};
