import { InitialPage } from './pages/InitialPage';

function App() {
  return (
    <>
      <div className='shape shape-1 animate-float'></div>
      <div
        className='shape shape-2 animate-float'
        style={{ animationDelay: '2s' }}
      ></div>
      <InitialPage />
    </>
  );
}

export default App;
