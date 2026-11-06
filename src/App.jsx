import { BackgroundShapes } from './components/BackgroundShapes';
import { MainTemplate } from './components/MainTemplate';
import { GameProvider } from './context/GameContext';
import { MainRouter } from './routers/MainRouter';

function App() {
  return (
    <GameProvider>
      <MainTemplate>
        <BackgroundShapes />
        <MainRouter />
      </MainTemplate>
    </GameProvider>
  );
}

export default App;
