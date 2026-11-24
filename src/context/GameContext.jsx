import { createContext, useContext, useEffect, useState } from 'react';
import gameConfig from '../../database/config.json';
import questionsData from '../../database/questions.json';
import initialTeams from '../../database/teams.json';

const STORAGE_KEY = '@echoquiz:game-state-v1';

// Valores de pontuação carregados do config.json (com fallback padrão)
export const POINTS_CORRECT = Number(gameConfig?.pointsCorrect ?? 100);
export const POINTS_INCORRECT = Number(gameConfig?.pointsIncorrect ?? -150);
export const ALLOW_NEGATIVE_SCORE = Boolean(
  gameConfig?.allowNegativeScore ?? false,
);

const getInitialState = () => ({
  teams: initialTeams.map(team => ({ ...team, score: 0 })),
  currentQuestionIndex: 0,
  currentTeamIndex: 0,
  questionStarterIndex: 0,
  passesCount: 0,
  isGameStarted: false,
  isGameFinished: false,
});

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (!savedState) return getInitialState();

    try {
      return JSON.parse(savedState);
    } catch (error) {
      console.error('Erro ao restaurar progresso do localStorage:', error);
      return getInitialState();
    }
  });

  // Sincroniza qualquer mudança de estado com o localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const {
    teams,
    currentQuestionIndex,
    currentTeamIndex,
    questionStarterIndex,
    passesCount,
    isGameStarted,
    isGameFinished,
  } = gameState;

  const currentQuestion =
    questionsData[currentQuestionIndex] || questionsData[0];
  const currentTeam = teams[currentTeamIndex] || teams[0];
  const maxPasses = teams.length;

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isGameStarted: true,
      isGameFinished: false,
    }));
  };

  const addScoreToCurrentTeam = points => {
    setGameState(prev => ({
      ...prev,
      teams: prev.teams.map((team, index) => {
        if (index !== prev.currentTeamIndex) return team;

        const nextScore = team.score + points;
        return {
          ...team,
          score: ALLOW_NEGATIVE_SCORE ? nextScore : Math.max(0, nextScore),
        };
      }),
    }));
  };

  const nextQuestion = () => {
    setGameState(prev => {
      const isLastQuestion =
        prev.currentQuestionIndex >= questionsData.length - 1;

      if (isLastQuestion) {
        return {
          ...prev,
          currentQuestionIndex: questionsData.length,
          isGameFinished: true,
        };
      }

      const nextStarter = (prev.questionStarterIndex + 1) % prev.teams.length;
      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        questionStarterIndex: nextStarter,
        currentTeamIndex: nextStarter,
        passesCount: 0,
      };
    });
  };

  const handlePass = () => {
    setGameState(prev => {
      if (prev.passesCount < maxPasses - 1) {
        return {
          ...prev,
          passesCount: prev.passesCount + 1,
          currentTeamIndex: (prev.currentTeamIndex + 1) % prev.teams.length,
        };
      }

      return {
        ...prev,
        passesCount: maxPasses,
        currentTeamIndex: prev.questionStarterIndex,
      };
    });
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGameState(getInitialState());
  };

  return (
    <GameContext.Provider
      value={{
        teams,
        questions: questionsData,
        currentQuestionIndex,
        currentQuestion,
        currentTeam,
        passesCount,
        maxPasses,
        pointsCorrect: POINTS_CORRECT,
        pointsIncorrect: POINTS_INCORRECT,
        allowNegativeScore: ALLOW_NEGATIVE_SCORE,
        isGameStarted,
        isGameFinished,
        startGame,
        addScoreToCurrentTeam,
        nextQuestion,
        handlePass,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
