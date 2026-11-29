import { Forward } from 'lucide-react';

export const PassButton = ({
  handlePassClick,
  passesCount,
  maxPasses,
  isTimerFinished,
}) => {
  const isDisabled = !isTimerFinished || passesCount >= maxPasses;

  return (
    <button
      type='button'
      onClick={handlePassClick}
      disabled={isDisabled}
      className={`px-8 py-3 bg-amber-500 text-white font-bold rounded-2xl shadow-[0_8px_0_0_#b45309] transition-all flex flex-col items-center ${
        isDisabled
          ? 'opacity-50 cursor-not-allowed shadow-none'
          : 'cursor-pointer hover:bg-amber-400 hover:shadow-[0_4px_0_0_#b45309] hover:translate-y-1 active:shadow-none active:translate-y-2'
      }`}
    >
      <span className='text-lg flex items-center gap-2'>
        <Forward className='w-5 h-5' /> Passar a Vez
      </span>
      <span className='text-xs bg-amber-700/40 px-2 py-0.5 rounded-full mt-1'>
        Passes: {passesCount}/{maxPasses}
      </span>
    </button>
  );
};
