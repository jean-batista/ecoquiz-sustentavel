import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GamePage } from '../pages/GamePage';
import { InitialPage } from '../pages/InitialPage';
import { ResultPage } from '../pages/ResultPage';
import { TeamPage } from '../pages/TeamPage';
import { ProtectedRoute } from './ProtectedRoute';

export const MainRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={
            <ProtectedRoute allowedStage='setup'>
              <InitialPage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/equipes'
          element={
            <ProtectedRoute allowedStage='setup'>
              <TeamPage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/jogo'
          element={
            <ProtectedRoute allowedStage='playing'>
              <GamePage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/resultado'
          element={
            <ProtectedRoute allowedStage='finished'>
              <ResultPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
