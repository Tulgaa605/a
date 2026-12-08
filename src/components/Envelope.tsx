import { useState } from 'react';

interface EnvelopeProps {
  id: number;
  children: React.ReactNode;
}

const Envelope: React.FC<EnvelopeProps> = ({ children }) => {
  const [isFolded, setIsFolded] = useState(true);
  const toggleFold = () => setIsFolded(!isFolded);

  return (
    <div
      className={`envelope relative bg-pink-200 cursor-pointer shadow-md shadow-red-400 ${
        isFolded ? 'fold' : ''
      }`}
      onClick={toggleFold}
    >
      <div className="top"></div>
      <div className="left"></div>
      <div className="back">
        <div className="letter bg-yellow-50 shadow-md rounded flex flex-col box-border text-center font-serif">
          {children}
        </div>
      </div>
      <div className="right"></div>
      <div className="bottom"></div>
    </div>
  );
};

export default Envelope;
