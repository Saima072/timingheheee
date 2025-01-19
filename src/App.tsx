import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Pehla from './components/Pehla.tsx';
import Dosra from './components/Dosra.tsx';
import MainPage from './components/MainPage.tsx';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/pehla" element={<Pehla />} />
        <Route path="/dosra" element={<Dosra />} />
      </Routes>
    </Router>
  );
};

export default App;
