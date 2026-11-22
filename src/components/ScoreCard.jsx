export const ScoreCard = ({ team, colors, isCurrent }) => {
  return (
    <div
      className={`glass-panel p-4 rounded-2xl flex items-center justify-between border-2 transition-all ${
        isCurrent
          ? `${colors.border} scale-105 shadow-lg`
          : 'border-transparent opacity-80'
      }`}
    >
      <div className='flex items-center gap-3'>
        <div className={`w-3 h-10 rounded-full ${colors.bg}`} />
        <div>
          <h4 className='font-bold text-slate-800 text-sm md:text-base leading-tight'>
            {team.name}
          </h4>
          <span className='text-xs text-slate-500 font-medium'>
            {isCurrent ? 'Jogando agora' : 'Aguardando vez'}
          </span>
        </div>
      </div>
      <div className='text-right'>
        <span className='text-xl md:text-2xl font-black text-slate-800'>
          {team.score}
        </span>
        <span className='block text-[10px] uppercase tracking-wider font-bold text-slate-400'>
          pts
        </span>
      </div>
    </div>
  );
};
