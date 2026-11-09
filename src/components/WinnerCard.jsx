import { Trophy } from 'lucide-react';
import { colorFormatter } from '../utils/colorFormatter';

export const WinnerCard = ({ winner }) => {
  if (!winner) return null;

  const winnerColors = colorFormatter(winner.color);

  return (
    <div
      className={`w-full max-w-2xl bg-white rounded-3xl p-8 shadow-xl border-4 flex flex-col items-center text-center transform transition-all hover:scale-105 ${winnerColors.border} relative overflow-hidden mb-10`}
    >
      {/* Fundo decorativo sutil com a cor da equipe */}
      <div className={`absolute inset-0 opacity-10 ${winnerColors.bg}`}></div>

      <Trophy
        className='w-24 h-24 text-yellow-500 mb-4 drop-shadow-md relative z-10'
        strokeWidth={1.5}
      />
      <span className='uppercase tracking-widest font-bold text-sm text-slate-500 relative z-10 mb-1'>
        Equipe Campeã
      </span>
      <h3 className='text-4xl font-black text-slate-800 relative z-10'>
        {winner.name}
      </h3>
      <div className='mt-4 px-6 py-2 bg-slate-100 rounded-full border border-slate-200 relative z-10'>
        <span className='text-3xl font-bold text-emerald-600'>
          {winner.score} <span className='text-lg text-slate-500'>pts</span>
        </span>
      </div>
    </div>
  );
};
