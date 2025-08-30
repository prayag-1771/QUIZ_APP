import { useState, useEffect } from 'react';

export default function QuestionTimer({ timeout, onTimeout }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onTimeout();
    }, timeout);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [onTimeout, timeout]);

  useEffect(()=>{
    const intervalId = setInterval(() => {
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 50);
    }, 50);
    return ()=>{clearInterval(intervalId)}
  },[])

  

  return <progress id="question-time" max={timeout} value={remainingTime} />;
}
