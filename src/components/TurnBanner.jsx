import { Clock, Play, Users } from 'lucide-react';

export const TurnBanner = ({
  currentTeam,
  isTimerStarted,
  isTimerFinished,
  timeLeft,
  teamColors,
  onStartTimer,
}) => {
  return (
    <div className='flex flex-col sm:flex-row items-center justify-center gap-4 mb-6'>
      <div
        id='turn-banner'
        className={`px-6 py-2 rounded-full font-bold text-lg md:text-xl flex items-center gap-3 
        transition-colors duration-300 ${teamColors.bg} text-white shadow-md`}
      >
        <Users className='w-6 h-6' />
        <span>Vez da Equipe: {currentTeam.name}</span>
      </div>

      {!isTimerStarted && !isTimerFinished ? (
        <button
          type='button'
          onClick={onStartTimer}
          className='px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95'
        >
          <Play className='w-4 h-4 fill-current' />
          <span>Iniciar Tempo ({timeLeft}s)</span>
        </button>
      ) : (
        <div
          className={`px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 border-2 ${
            isTimerFinished
              ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
              : 'bg-amber-100 text-amber-700 border-amber-300 animate-pulse'
          }`}
        >
          <Clock className='w-4 h-4' />
          <span>
            {isTimerFinished
              ? 'Tempo esgotado - Responda!'
              : `Tempo da Questão: ${timeLeft}s`}
          </span>
        </div>
      )}
    </div>
  );
};
