import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Sidebar from './components/layout/Sidebar'


function App() {

  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar activeItem={activePage} onSelect={setActivePage} />
      <main style={{ padding: '24px', flex: 1, textAlign: 'left' }}>
        <h2>Active Section: {activePage}</h2>
      </main>
    </div>
  );
}

export default App;
