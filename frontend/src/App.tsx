import { HashRouter } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { AppRoutes } from './routes';

function App() {
  return (
    <HashRouter>
      <Navbar />
      <main>
        <AppRoutes />
      </main>
    </HashRouter>
  );
}

export default App;