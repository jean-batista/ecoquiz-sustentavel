import { Users2 } from 'lucide-react';
import { colorFormatter } from '../utils/colorFormatter';

export const TeamCard = ({ name, members, color }) => {
  const { bg, border, text } = colorFormatter(color);

  return (
    <article
      className={`glass-card rounded-2xl p-6 border-2 flex flex-col items-center  
    transform hover:scale-105 transition-transform ${bg} ${border} ${text}`}
    >
      <div className='w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm'>
        <Users2 />
      </div>
      <h3 className='text-2xl font-black mb-4 text-center'>{name}</h3>
      <ul className='w-full bg-white/50 rounded-xl p-4 text-center font-medium shadow-inner'>
        {members.map((member, index) => (
          <li
            key={index}
            className='py-1 border-b border-black/5 last:border-0'
          >
            {member}
          </li>
        ))}
      </ul>
    </article>
  );
};
