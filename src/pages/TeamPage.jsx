import { Flag, Play } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { TeamCard } from '../components/TeamCard';
import { DefaultButton } from '../components/DefaultButton';

export const TeamPage = () => {
  // Puxa as equipes do Context global (já com a propriedade score inicializada em 0)
  const { teams } = useGame();

  const navigate = useNavigate();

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
            score={team.score} // opcional: enviar o score se quiser exibir no card
          />
        ))}
      </div>

      <div className='flex justify-center mt-auto'>
        <DefaultButton
          variant='primary'
          size='lg'
          icon={Play}
          onClick={() => navigate('/jogo')}
        >
          Começar Rodadas!
        </DefaultButton>
      </div>
    </section>
  );
};
