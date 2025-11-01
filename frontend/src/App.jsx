import { HabitProvider } from './context/HabitContext';
import Navbar from './components/Navbar';
import HabitForm from './components/HabitForm';
import Home from './pages/Home';
import './index.css';

function App() {
  return (
    <HabitProvider>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <div className="layout">
              <div className="sidebar">
                <HabitForm />
              </div>
              <div className="content">
                <Home />
              </div>
            </div>
          </div>
        </main>
      </div>
    </HabitProvider>
  );
}

export default App;