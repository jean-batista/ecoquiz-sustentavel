import { useEffect, useState } from 'react';
import gameConfig from '../../database/config.json';

const INITIAL_TIMER = Number(gameConfig?.questionTimerSeconds) || 30;

export const useQuestionTimer = (currentQuestionIndex, isPaused) => {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIMER);
  const [isTimerFinished, setIsTimerFinished] = useState(false);

  // Reseta o temporizador sempre que a Pergunta mudar
  useEffect(() => {
    setTimeLeft(INITIAL_TIMER);
    setIsTimerFinished(false);
  }, [currentQuestionIndex]);

  // Executa o decremento por segundo
  useEffect(() => {
    if (isTimerFinished) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        // Pausa a contagem regressiva se houver modal ativo
        if (isPaused) return prev;

        if (prev <= 1) {
          clearInterval(timer);
          setIsTimerFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, isTimerFinished, isPaused]);

  return { timeLeft, isTimerFinished };
};
