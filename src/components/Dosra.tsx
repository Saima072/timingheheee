import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './../App.css';

const Dosra: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null); // Type for ref
  const audioRef = useRef<HTMLAudioElement | null>(null); // Type for ref

  useEffect(() => {
    const colors: string[] = [
      '#FF0000',
      '#0000FF',
      '#008000',
      '#FFFF00',
      '#E29689',
    ]; // Explicitly typed
    let index: number = 0; // Explicit type for index

    const changeColor = () => {
      if (containerRef.current) {
        containerRef.current.style.backgroundColor = colors[index];
        index = (index + 1) % colors.length;
      }
    };

    const interval = setInterval(changeColor, 500);

    if (audioRef.current) {
      audioRef.current
        .play()
        .catch((err) => console.error('Audio failed to play:', err));
    }

    return () => {
      clearInterval(interval);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="container">
      <h1>Wah kya Timing hai yawr!</h1>
      <div>
        <Link to="/" className="button">
          hehe
        </Link>
      </div>
      <audio ref={audioRef} loop>
        <source src="./assets/cheer.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default Dosra;
