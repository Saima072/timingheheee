import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Pehla: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString('en-US', { hour12: true });
      setTime(formattedTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <div className="container">
      <h1>Current Time</h1>
      <h2>{time}</h2>
      <div>
        <Link to="/dosra" className="button">
          Dosra Button
        </Link>
      </div>
    </div>
  );
};

export default Pehla;
