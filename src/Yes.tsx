import Envelope from './components/Envelope';
import './Yes.css';
import { useEffect, useState } from 'react';

const Yes = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const messages = [
    'Зиакк ингээд энэ хорвоод мэндэлсэн өдрийн мэнд.🥳🎉🎂',
    'Үнэхээр мундаг хөөрхөн охин шүү.❤️',
    'Сайхан баярлаарай битгий гуниглаарай.😉💪',
  ];

  const envelopes = messages.map((message, index) => (
    <div key={index} className="flex flex-col items-center">
      <Envelope id={index}>{message}</Envelope>
    </div>
  ));
  return (
    <>
      <div className={`yes-page bg-red-950 w-full flex flex-col justify-center ${isVisible ? 'page-transition-in' : ''}`}>
        <div className="yes-card bg-black rounded-3xl shadow-2xl opacity-70 shadow-red-600">
          <div className="yes-intro">
            <h1 className="text-slate-100 text-center red-shadow yes-title">
              Happy Birthday Emii!🎉🎂
            </h1>
            <p className="text-slate-100 text-center yes-subtitle">
              May all the most beautiful things in life be meant only for you💫
            </p>
          </div>
          <div className="envelopes-container flex justify-center flex-col xl:flex-row">
            {envelopes}
          </div>
        </div>
      </div>
    </>
  );
};
export default Yes;
