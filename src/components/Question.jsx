export const Question = ({
  handleSelectOption,
  isTimerFinished,
  letter,
  option,
}) => {
  return (
    <button
      onClick={() => handleSelectOption(option)}
      disabled={!isTimerFinished}
      className={`p-5 rounded-2xl border-2 text-left text-slate-700 font-medium text-lg flex items-center gap-4 
        shadow-sm transition-all ${
          isTimerFinished
            ? 'bg-white hover:bg-emerald-50 hover:border-emerald-400 cursor-pointer border-slate-200 active:scale-[0.99]'
            : 'bg-slate-100/70 border-slate-200 cursor-not-allowed opacity-60'
        }`}
    >
      <span className='w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0'>
        {letter}
      </span>
      <span>{option}</span>
    </button>
  );
};
