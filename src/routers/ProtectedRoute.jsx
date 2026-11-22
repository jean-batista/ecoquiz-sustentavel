import { Navigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export const ProtectedRoute = ({ children, allowedStage }) => {
  const { isGameStarted, isGameFinished } = useGame();

  // Determina o estágio real salvo no estado
  let currentStage = 'setup';
  if (isGameFinished) {
    currentStage = 'finished';
  } else if (isGameStarted) {
    currentStage = 'playing';
  }

  // Se a rota atual não condiz com o estágio do jogo, redireciona para onde o usuário parou
  if (currentStage !== allowedStage) {
    const redirectMap = {
      setup: '/equipes',
      playing: '/jogo',
      finished: '/resultado',
    };

    return <Navigate to={redirectMap[currentStage]} replace />;
  }

  return children;
};
