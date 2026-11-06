import { createContext, useContext, useState } from 'react';
import initialTeams from '../../database/teams.json';
import questionsData from '../../database/questions.json';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [teams, setTeams] = useState(() =>
    initialTeams.map(team => ({ ...team, score: 0 })),
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Guarda quem é a equipe da VEZ ATUAL
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);

  // Guarda quem é a EQUIPE ORIGINAL que começou a pergunta atual
  const [questionStarterIndex, setQuestionStarterIndex] = useState(0);

  const [passesCount, setPassesCount] = useState(0);

  // Quantidade máxima de passes permitidos por pergunta (ex: número de equipes - 1)
  const maxPasses = teams.length;

  // Adiciona pontuação à equipe da vez
  const addScoreToCurrentTeam = points => {
    const currentTeamId = teams[currentTeamIndex].id;
    setTeams(prevTeams =>
      prevTeams.map(team =>
        team.id === currentTeamId
          ? { ...team, score: team.score + points }
          : team,
      ),
    );
  };

  // Avança para a próxima pergunta e define a próxima equipe inicial
  const nextQuestion = () => {
    if (currentQuestionIndex < questionsData.length - 1) {
      // A nova pergunta começa com a equipe seguinte à que começou a pergunta anterior
      const nextStarter = (questionStarterIndex + 1) % teams.length;

      setQuestionStarterIndex(nextStarter);
      setCurrentTeamIndex(nextStarter);
      setPassesCount(0);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentQuestionIndex(questionsData.length);
    }
  };

  // Lógica principal de Passar a Vez
  const handlePass = () => {
    // Se ainda há passes disponíveis antes de estourar o limite
    if (passesCount < maxPasses - 1) {
      setPassesCount(prev => prev + 1);
      // Passa a vez para a próxima equipe na sequência
      setCurrentTeamIndex(prev => (prev + 1) % teams.length);
    } else {
      // Quando TODAS as outras equipes passaram, retorna a vez para a equipe ORIGINAL
      setPassesCount(maxPasses);
      setCurrentTeamIndex(questionStarterIndex);
    }
  };

  const resetGame = () => {
    setTeams(prevTeams => prevTeams.map(team => ({ ...team, score: 0 })));
    setCurrentQuestionIndex(0);
    setCurrentTeamIndex(0);
    setQuestionStarterIndex(0);
    setPassesCount(0);
  };

  return (
    <GameContext.Provider
      value={{
        teams,
        questions: questionsData,
        currentQuestionIndex,
        currentQuestion: questionsData[currentQuestionIndex],
        currentTeam: teams[currentTeamIndex],
        originalTeam: teams[questionStarterIndex], // Equipe que iniciou a pergunta
        passesCount,
        maxPasses,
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
