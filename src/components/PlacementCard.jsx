import { colorFormatter } from '../utils/colorFormatter';

export const PlacementCard = ({ team, position }) => {
  const colors = colorFormatter(team.color);

  return (
    <div className='flex items-center justify-between p-5 bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-slate-200 shadow-sm'>
      <div className='flex items-center gap-4'>
        <div className='w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-black text-slate-500 text-xl shadow-inner'>
          {position}º
        </div>
        <div className={`w-2 h-12 rounded-full ${colors.bg}`} />
        <div>
          <h4 className='font-bold text-slate-800 text-lg'>{team.name}</h4>
          <span className='text-sm text-slate-500 font-medium'>
            {position}º Lugar no Pódio
          </span>
        </div>
      </div>
      <div className='text-right'>
        <span className='text-2xl font-black text-slate-700'>{team.score}</span>
        <span className='text-xs uppercase font-bold text-slate-400 ml-1'>
          pts
        </span>
      </div>
    </div>
  );
};
