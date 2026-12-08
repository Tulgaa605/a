import './App.css';
import Background from './components/Background';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSlutAnimating, setIsSlutAnimating] = useState(false);

  const handleClick = () => {
    setIsSlutAnimating(true);
    setTimeout(() => {
      setIsTransitioning(true);
    }, 800);
    setTimeout(() => {
      navigate('/yes');
    }, 1400);
  };

  return (
    <>
      <div className={`page-shell relative text-center ${isTransitioning ? 'page-transition-out' : ''}`}>
        <div className="hero-copy">
          <h1 className="hero-title white-shadow">
            To continue, please click{' '}
            <span 
              className={`hero-link cursor-pointer underline heart-pulse transition-all duration-300 ${isSlutAnimating ? 'slut-animation' : ''}`}
              onClick={handleClick}
            >
              here
            </span>
            .
          </h1>
          {isSlutAnimating && (
            <div className="heart-particles">
              <span>💖</span>
            </div>
          )}
        </div>
        <Background />
      </div>
    </>
  );
}

export default App;
