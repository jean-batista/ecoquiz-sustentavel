import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OptionButton } from '../components/OptionButton';
import { PassButton } from '../components/PassButton';
import { ScoreCard } from '../components/ScoreCard';
import { TurnBanner } from '../components/TurnBanner';
import { useGame } from '../context/GameContext';
import { useQuestionTimer } from '../hooks/useQuestionTimer';
import { GameModal } from '../modals/GameModal';
import { colorFormatter } from '../utils/colorFormatter';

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
    addScoreToCurrentTeam,
    nextQuestion,
    handlePass,
  } = useGame();

  // Modais de interface
  const [modalFeedback, setModalFeedback] = useState(null);
  const [modalPass, setModalPass] = useState(null);

  // Custom Hook do Temporizador
  const isModalOpen = Boolean(modalFeedback || modalPass);
  const { timeLeft, isTimerFinished } = useQuestionTimer(
    currentQuestionIndex,
    isModalOpen,
  );

  // Redireciona para o resultado final após a última pergunta
  useEffect(() => {
    if (currentQuestionIndex >= questions.length) {
      navigate('/resultado');
    }
  }, [currentQuestionIndex, questions.length, navigate]);

  if (currentQuestionIndex >= questions.length) return null;

  const teamColors = colorFormatter(currentTeam.color);

  // Processa a resposta da equipe
  const handleSelectOption = chosenLetter => {
    if (!isTimerFinished) return;

    const isCorrect =
      chosenLetter === currentQuestion.correctAnswer.toUpperCase();
    addScoreToCurrentTeam(isCorrect ? 100 : -150);

    setModalFeedback({ isCorrect, chosenLetter });
  };

  const handleContinueFeedback = () => {
    setModalFeedback(null);
    nextQuestion();
  };

  // Intercepta e confirma a passagem de vez
  const handlePassClick = () => {
    if (passesCount >= maxPasses) return;

    const currentIndex = teams.findIndex(t => t.id === currentTeam.id);
    const nextTeam = teams[(currentIndex + 1) % teams.length];

    setModalPass({
      oldTeam: currentTeam.name,
      nextTeam: nextTeam.name,
    });
  };

  const handleConfirmPass = () => {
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
        <TurnBanner
          currentTeam={currentTeam}
          isTimerFinished={isTimerFinished}
          timeLeft={timeLeft}
          teamColors={teamColors}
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

        {/* Controles de Turno */}
        <div className='pt-6 border-t border-slate-200/50 flex justify-center'>
          <PassButton
            handlePassClick={handlePassClick}
            passesCount={passesCount}
            maxPasses={maxPasses}
          />
        </div>
      </div>

      {/* Modal de Feedback (Acerto / Erro) */}
      {modalFeedback && (
        <GameModal
          type={modalFeedback.isCorrect ? 'correct' : 'incorrect'}
          data={{
            teamName: currentTeam.name,
            chosenLetter: modalFeedback.chosenLetter,
            correctAnswer: currentQuestion.correctAnswer,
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
