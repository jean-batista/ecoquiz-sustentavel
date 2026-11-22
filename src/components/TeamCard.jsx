import { ShieldCheck } from 'lucide-react';
import { colorFormatter } from '../utils/colorFormatter';

export const TeamCard = ({ name, color, index }) => {
  const { bg, border, text } = colorFormatter(color);

  return (
    <div
      className={`rounded-2xl p-6 border-2 ${bg} ${border} shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.02]`}
    >
      <div
        className={`w-14 h-14 rounded-2xl bg-white/80 flex items-center justify-center shrink-0 shadow-xs ${text}`}
      >
        <ShieldCheck size={30} />
      </div>

      <div className='text-left'>
        {index && (
          <span className='text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5'>
            Equipe {index}
          </span>
        )}
        <h3 className={`text-xl md:text-2xl font-black ${text}`}>{name}</h3>
        <p className='text-sm font-medium text-slate-600 mt-0.5'>
          Pronta para o desafio!
        </p>
      </div>
    </div>
  );
};
