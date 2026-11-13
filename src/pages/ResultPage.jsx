import { Home, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DefaultButton } from '../components/DefaultButton';
import { PlacementCard } from '../components/PlacementCard';
import { WinnerCard } from '../components/WinnerCard';
import { useGame } from '../context/GameContext';

export const ResultPage = () => {
  const navigate = useNavigate();
  const { teams, resetGame } = useGame();

  // Ordena as equipes pela pontuação (do maior para o menor)
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  // Separa o vencedor das demais equipes
  const winner = sortedTeams[0];
  const otherTeams = sortedTeams.slice(1);

  const handleRestart = () => {
    resetGame();
    navigate('/');
  };

  const handlePlayAgain = () => {
    resetGame();
    navigate('/equipes');
  };

  return (
    <section
      id='screen-result'
      className='screen glass-panel rounded-3xl p-8 md:p-12 max-w-4xl w-full relative z-10 flex flex-col items-center'
    >
      <div className='text-center mb-8'>
        <h2 className='text-4xl md:text-5xl font-black text-slate-800 mb-2 tracking-tight'>
          Fim de Jogo!
        </h2>
        <p className='text-slate-600 text-lg'>
          Confira o placar final do EcoQuiz Sustentável
        </p>
      </div>

      <WinnerCard winner={winner} />

      <div className='w-full max-w-2xl flex flex-col gap-4 mb-12'>
        {otherTeams.map((team, index) => (
          <PlacementCard
            key={team.id}
            team={team}
            position={index + 2} // index 0 vira 2º lugar
          />
        ))}
      </div>

      {/* Botões de Ação */}
      <div className='flex flex-col sm:flex-row gap-4 w-full justify-center mt-auto'>
        <DefaultButton
          variant='primary'
          size='lg'
          icon={RotateCcw}
          onClick={handlePlayAgain}
        >
          Jogar Novamente
        </DefaultButton>

        <DefaultButton
          variant='secondary'
          size='lg'
          icon={Home}
          onClick={handleRestart}
        >
          Voltar ao Início
        </DefaultButton>
      </div>
    </section>
  );
};
