import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Repeat,
  XCircle,
} from 'lucide-react';
import { DefaultButton } from '../components/DefaultButton';

export const GameModal = ({ type, data, onConfirm }) => {
  const isCorrect = type === 'correct';
  const isIncorrect = type === 'incorrect';
  const isPass = type === 'pass';

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn'>
      <div className='bg-white rounded-3xl p-6 md:p-10 max-w-xl w-full shadow-2xl border border-slate-100 text-center flex flex-col items-center'>
        {/* Ícone e Título conforme o tipo do modal */}
        {isCorrect && (
          <>
            <div className='w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4'>
              <CheckCircle2 size={38} />
            </div>
            <h3 className='text-2xl md:text-3xl font-black text-slate-800 mb-2'>
              Resposta Correta!
            </h3>
            <p className='text-slate-600 text-base md:text-lg mb-5'>
              Parabéns,{' '}
              <strong className='text-emerald-700'>{data.teamName}</strong>!
              Vocês acertaram com a alternativa{' '}
              <strong className='text-slate-800'>{data.chosenLetter}</strong>.
            </p>
          </>
        )}

        {isIncorrect && (
          <>
            <div className='w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4'>
              <XCircle size={38} />
            </div>
            <h3 className='text-2xl md:text-3xl font-black text-slate-800 mb-2'>
              Quase lá!
            </h3>
            <p className='text-slate-600 text-base md:text-lg mb-5'>
              A equipe{' '}
              <strong className='text-slate-800'>{data.teamName}</strong>{' '}
              escolheu a <strong>{data.chosenLetter}</strong>, mas a resposta
              correta era a{' '}
              <strong className='text-emerald-700'>{data.correctAnswer}</strong>
              .
            </p>
          </>
        )}

        {isPass && (
          <>
            <div className='w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mb-4'>
              <Repeat size={36} />
            </div>
            <h3 className='text-2xl md:text-3xl font-black text-slate-800 mb-2'>
              Passando a Vez!
            </h3>
            <p className='text-slate-600 text-base md:text-lg mb-6'>
              A equipe{' '}
              <strong className='text-slate-800'>{data.oldTeam}</strong> passou
              a pergunta para{' '}
              <strong className='text-amber-700'>{data.nextTeam}</strong>.
            </p>
          </>
        )}

        {/* Quadro didático com a explicação da questão (renderizado apenas se existir) */}
        {(isCorrect || isIncorrect) && data.explanation && (
          <div className='w-full text-left bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 md:p-5 mb-7'>
            <div className='flex items-center gap-2 text-emerald-800 font-bold text-sm uppercase tracking-wider mb-1.5'>
              <Lightbulb size={18} className='text-amber-500 shrink-0' />
              <span>Você sabia? (ODS 12)</span>
            </div>
            <p className='text-slate-700 text-sm md:text-base leading-relaxed'>
              {data.explanation}
            </p>
          </div>
        )}

        <DefaultButton
          variant='primary'
          size='lg'
          icon={ArrowRight}
          onClick={onConfirm}
        >
          {isPass ? 'Confirmar Passagem' : 'Próxima Pergunta'}
        </DefaultButton>
      </div>
    </div>
  );
};
