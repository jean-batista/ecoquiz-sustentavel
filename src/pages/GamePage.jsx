import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OptionButton } from '../components/OptionButton';
import { PassButton } from '../components/PassButton';
import { ScoreCard } from '../components/ScoreCard';
import { TurnBanner } from '../components/TurnBanner';
import { useGame } from '../context/GameContext';
import { useQuestionTimer } from '../hooks/useQuestionTimer';
import { GameModal } from '../modals/GameModal';
import { colorFormatter } from '../utils/colorFormatter';
import {
  isSoundMuted,
  playClick,
  playCorrect,
  playPass,
  playTick,
  playTimeUp,
  playWrong,
  toggleMute,
} from '../utils/soundEffects';

export const GamePage = () => {
  const navigate = useNavigate();

  const {
    teams,
    questions,
    currentQuestionIndex,
    currentQuestion,
    currentTeam,
    passesCount,
    maxPasses,
    pointsCorrect,
    pointsIncorrect,
    addScoreToCurrentTeam,
    nextQuestion,
    handlePass,
  } = useGame();

  // Modais de interface e controle de som
  const [modalFeedback, setModalFeedback] = useState(null);
  const [modalPass, setModalPass] = useState(null);
  const [muted, setMuted] = useState(() => isSoundMuted());

  // Guarda o último segundo que emitiu som para evitar repetições na mesma rodada
  const lastSoundKeyRef = useRef(null);

  // Custom Hook do Temporizador
  const isModalOpen = Boolean(modalFeedback || modalPass);
  const { timeLeft, isTimerStarted, isTimerFinished, startTimer } =
    useQuestionTimer(currentQuestionIndex, isModalOpen);

  // Efeitos sonoros do cronômetro (bipe nos últimos 5s e aviso ao liberar resposta)
  useEffect(() => {
    if (
      !isTimerStarted ||
      isModalOpen ||
      currentQuestionIndex >= questions.length
    )
      return;

    const soundKey = `${currentQuestionIndex}-${timeLeft}`;
    if (lastSoundKeyRef.current === soundKey) return;

    if (timeLeft > 0 && timeLeft <= 5 && !isTimerFinished) {
      lastSoundKeyRef.current = soundKey;
      playTick(timeLeft <= 3);
    } else if (timeLeft === 0 && isTimerFinished) {
      lastSoundKeyRef.current = soundKey;
      playTimeUp();
    }
  }, [
    timeLeft,
    isTimerStarted,
    isTimerFinished,
    isModalOpen,
    currentQuestionIndex,
    questions.length,
  ]);

  // Redireciona para o resultado final após a última pergunta
  useEffect(() => {
    if (currentQuestionIndex >= questions.length) {
      navigate('/resultado');
    }
  }, [currentQuestionIndex, questions.length, navigate]);

  if (currentQuestionIndex >= questions.length) return null;

  const teamColors = colorFormatter(currentTeam.color);

  const handleToggleSound = () => {
    const nextMutedState = toggleMute();
    setMuted(nextMutedState);
  };

  const handleStartTimer = () => {
    playClick();
    startTimer();
  };

  // Processa a resposta da equipe
  const handleSelectOption = chosenLetter => {
    if (!isTimerFinished) return;

    const isCorrect =
      chosenLetter === currentQuestion.correctAnswer.toUpperCase();

    if (isCorrect) {
      playCorrect();
    } else {
      playWrong();
    }

    addScoreToCurrentTeam(isCorrect ? pointsCorrect : pointsIncorrect);
    setModalFeedback({ isCorrect, chosenLetter });
  };

  const handleContinueFeedback = () => {
    playClick();
    setModalFeedback(null);
    nextQuestion();
  };

  // Intercepta e confirma a passagem de vez
  const handlePassClick = () => {
    if (!isTimerFinished || passesCount >= maxPasses) return;

    playClick();
    const currentIndex = teams.findIndex(t => t.id === currentTeam.id);
    const nextTeam = teams[(currentIndex + 1) % teams.length];

    setModalPass({
      oldTeam: currentTeam.name,
      nextTeam: nextTeam.name,
    });
  };

  const handleConfirmPass = () => {
    playPass();
    setModalPass(null);
    handlePass();
  };

  return (
    <section
      id='screen-game'
      className='screen w-full max-w-6xl relative z-10 flex flex-col gap-6 p-4 md:p-0'
    >
      {/* Placar Dinâmico */}
      <div
        id='scoreboard-container'
        className='grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-2'
      >
        {teams.map(team => (
          <ScoreCard
            key={team.id}
            team={team}
            colors={colorFormatter(team.color)}
            isCurrent={team.id === currentTeam.id}
          />
        ))}
      </div>

      {/* Área da Pergunta */}
      <div className='glass-panel rounded-3xl p-6 md:p-10 w-full relative'>
        {/* Botão discreto para silenciar/ativar áudio durante a aula */}
        <div className='flex justify-end mb-2'>
          <button
            type='button'
            onClick={handleToggleSound}
            title={
              muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'
            }
            className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer'
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{muted ? 'Som mudo' : 'Som ativo'}</span>
          </button>
        </div>

        <TurnBanner
          currentTeam={currentTeam}
          isTimerStarted={isTimerStarted}
          isTimerFinished={isTimerFinished}
          timeLeft={timeLeft}
          teamColors={teamColors}
          onStartTimer={handleStartTimer}
        />

        <div className='text-center mb-8'>
          <span className='text-emerald-600 font-bold text-sm tracking-widest uppercase'>
            Pergunta {currentQuestionIndex + 1} de {questions.length}
          </span>
          <h3 className='text-2xl md:text-3xl font-black text-slate-800 mt-2 leading-tight'>
            {currentQuestion.question}
          </h3>
        </div>

        {/* Alternativas */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-10'>
          {currentQuestion.options.map((option, index) => {
            const letter = String.fromCharCode(65 + index);
            return (
              <OptionButton
                key={letter}
                letter={letter}
                option={option}
                isTimerFinished={isTimerFinished}
                onSelect={() => handleSelectOption(letter)}
              />
            );
          })}
        </div>

        {/* Controles de Turno (só exibe Passar a Vez se houver penalidade por erro) */}
        {pointsIncorrect < 0 && (
          <div className='pt-6 border-t border-slate-200/50 flex justify-center'>
            <PassButton
              handlePassClick={handlePassClick}
              passesCount={passesCount}
              maxPasses={maxPasses}
              isTimerFinished={isTimerFinished}
            />
          </div>
        )}
      </div>

      {/* Modal de Feedback (Acerto / Erro) */}
      {modalFeedback && (
        <GameModal
          type={modalFeedback.isCorrect ? 'correct' : 'incorrect'}
          data={{
            teamName: currentTeam.name,
            chosenLetter: modalFeedback.chosenLetter,
            correctAnswer: currentQuestion.correctAnswer,
            explanation: currentQuestion.explanation,
          }}
          onConfirm={handleContinueFeedback}
        />
      )}

      {/* Modal de Passar a Vez */}
      {modalPass && (
        <GameModal type='pass' data={modalPass} onConfirm={handleConfirmPass} />
      )}
    </section>
  );
};
