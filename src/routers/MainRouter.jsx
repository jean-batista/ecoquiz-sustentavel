import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { InitialPage } from '../pages/InitialPage';
import { TeamPage } from '../pages/TeamPage';
import { GamePage } from '../pages/GamePage';

export const MainRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<InitialPage />} />
        <Route path='/equipes' element={<TeamPage />} />
        <Route path='/jogo' element={<GamePage />} />
      </Routes>
    </BrowserRouter>
  );
};
