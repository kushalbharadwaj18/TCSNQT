import React, { useEffect, useState } from 'react';
import { timeUtils } from '../utils/storage';

export const Timer = ({ timeRemaining, onTimeUp, showWarning = true }) => {
  const [displayTime, setDisplayTime] = useState('0:00');
  const [isWarning, setIsWarning] = useState(false);
  const [isDanger, setIsDanger] = useState(false);

  useEffect(() => {
    setDisplayTime(timeUtils.formatTime(timeRemaining));

    // Show warning at 5 minutes
    if (showWarning && timeRemaining === 300) {
      setIsWarning(true);
    }

    // Show danger at 1 minute
    if (timeRemaining === 60) {
      setIsDanger(true);
    }

    // Call onTimeUp when time reaches 0
    if (timeRemaining === 0) {
      onTimeUp();
    }
  }, [timeRemaining, onTimeUp, showWarning]);

  const getClassName = () => {
    if (isDanger) return 'timer danger';
    if (isWarning) return 'timer warning';
    return 'timer';
  };

  return <div className={getClassName()}>{displayTime}</div>;
};

export default Timer;
