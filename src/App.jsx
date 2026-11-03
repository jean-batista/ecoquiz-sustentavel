import { MainTemplate } from './components/MainTemplate';
import { InitialPage } from './pages/InitialPage';
import { TeamPage } from './pages/TeamPage';
import { MainRouter } from './routers/MainRouter';

function App() {
  return (
    <MainTemplate>
      <div className='shape shape-1 animate-float'></div>
      <div
        className='shape shape-2 animate-float'
        style={{ animationDelay: '2s' }}
      ></div>
      <MainRouter />
    </MainTemplate>
  );
}

export default App;
