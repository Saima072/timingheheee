import React from 'react';
import { Link } from 'react-router-dom';

const MainPage: React.FC = () => {
  return (
    <div className="container">
      <h1>Timing</h1>
      <div>
        <Link to="/pehla" className="button">
          Pehla Button
        </Link>
      </div>
    </div>
  );
};

export default MainPage;
