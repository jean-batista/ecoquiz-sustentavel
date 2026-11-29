import { useEffect, useState } from 'react';
import gameConfig from '../../database/config.json';

const INITIAL_TIMER = Number(gameConfig?.questionTimerSeconds) || 30;
const IS_AUTO_START = gameConfig?.timerMode === 'automatic';

export const useQuestionTimer = (currentQuestionIndex, isPaused) => {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIMER);
  const [isTimerStarted, setIsTimerStarted] = useState(IS_AUTO_START);
  const [isTimerFinished, setIsTimerFinished] = useState(false);

  // Reseta o temporizador conforme o modo configurado (manual ou automatic)
  useEffect(() => {
    setTimeLeft(INITIAL_TIMER);
    setIsTimerStarted(IS_AUTO_START);
    setIsTimerFinished(false);
  }, [currentQuestionIndex]);

  const startTimer = () => {
    if (!isTimerFinished) {
      setIsTimerStarted(true);
    }
  };

  // Executa o decremento por segundo apenas após o início manual
  useEffect(() => {
    if (!isTimerStarted || isTimerFinished) return;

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
  }, [currentQuestionIndex, isTimerStarted, isTimerFinished, isPaused]);

  return { timeLeft, isTimerStarted, isTimerFinished, startTimer };
};
