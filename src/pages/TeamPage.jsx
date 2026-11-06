import { Flag } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { TeamCard } from '../components/TeamCard';

export const TeamPage = () => {
  // Puxa as equipes do Context global (já com a propriedade score inicializada em 0)
  const { teams } = useGame();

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
        <NavLink
          to='/jogo'
          className='group relative inline-flex items-center justify-center gap-3 px-8 py-4 
        bg-blue-500 text-white font-bold text-xl rounded-full shadow-[0_8px_0_0_#1d4ed8] 
        hover:bg-blue-400 hover:shadow-[0_4px_0_0_#1d4ed8] hover:translate-y-1 transition-all active:shadow-none 
        active:translate-y-2 cursor-pointer'
        >
          <span>Começar Rodadas!</span>
          <Flag />
        </NavLink>
      </div>
    </section>
  );
};
