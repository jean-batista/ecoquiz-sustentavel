import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DefaultButton } from '../components/DefaultButton';
import { TeamCard } from '../components/TeamCard';
import { useGame } from '../context/GameContext';
import { playClick } from '../utils/soundEffects';

export const TeamPage = () => {
  // Puxa as equipes do Context global (já com a propriedade score inicializada em 0)
  const { teams, startGame } = useGame();

  const navigate = useNavigate();

  const handleStartGame = () => {
    playClick();
    startGame();
    navigate('/jogo');
  };

  return (
    <section
      id='screen-teams'
      className='screen glass-panel rounded-3xl p-8 md:p-10 max-w-5xl w-full relative z-10 flex flex-col'
    >
      <div className='text-center mb-8'>
        <h2 className='text-3xl md:text-4xl font-black text-slate-800 mb-2'>
          As Equipes
        </h2>
        <p className='text-slate-600'>
          Conheça os quartetos que vão disputar o EcoQuiz hoje!
        </p>
      </div>

      {/* Grid de cards das equipes */}
      <div
        id='teams-grid'
        className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-10'
      >
        {teams.map(team => (
          <TeamCard
            key={team.id}
            name={team.name}
            members={team.members}
            color={team.color}
            score={team.score}
          />
        ))}
      </div>

      <div className='flex justify-center mt-auto'>
        <DefaultButton
          variant='primary'
          size='lg'
          icon={Play}
          onClick={handleStartGame}
        >
          Começar Rodadas!
        </DefaultButton>
      </div>
    </section>
  );
};
