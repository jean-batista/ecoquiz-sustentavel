import { Clock, Play, Users } from 'lucide-react';
import { getVibrantTeamStyle } from '../utils/vibrantTeamColors';

export const TurnBanner = ({
  currentTeam,
  isTimerStarted,
  isTimerFinished,
  timeLeft,
  teamColors,
  onStartTimer,
}) => {
  const vibrantStyle = getVibrantTeamStyle(currentTeam?.color, teamColors?.bg);

  return (
    <div className='flex flex-col sm:flex-row items-center justify-center gap-3 mb-6'>
      <div
        id='turn-banner'
        className={`px-6 py-2.5 rounded-full font-extrabold text-base md:text-lg tracking-wide flex items-center gap-2.5 
        transition-all duration-300 ${vibrantStyle} text-white shadow-md`}
      >
        <Users className='w-5 h-5 shrink-0' />
        <span>Vez da Equipe: {currentTeam.name}</span>
      </div>

      {!isTimerStarted && !isTimerFinished ? (
        <button
          type='button'
          onClick={onStartTimer}
          className='px-5 py-2.5 sm:min-w-68.75 justify-center rounded-full font-bold text-sm md:text-base flex items-center gap-2 border-2 border-emerald-600 bg-emerald-600 hover:bg-emerald-700 hover:border-emerald-700 text-white shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95'
        >
          <Play className='w-4 h-4 fill-current shrink-0' />
          <span>Iniciar Tempo ({timeLeft}s)</span>
        </button>
      ) : (
        <div
          className={`px-5 py-2.5 sm:min-w-68.75 justify-center rounded-full font-bold text-sm md:text-base flex items-center gap-2 border-2 ${
            isTimerFinished
              ? 'bg-emerald-100 text-emerald-800 border-emerald-400'
              : 'bg-amber-100 text-amber-800 border-amber-400 animate-pulse'
          }`}
        >
          <Clock className='w-4 h-4 shrink-0' />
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
