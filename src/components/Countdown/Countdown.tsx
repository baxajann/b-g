import React, { useState, useEffect } from 'react';
import styles from './Countdown.module.css';

export const Countdown: React.FC = () => {
  const calculateTimeLeft = () => {
    // Target date: June 19th of the current or next year
    const year = new Date().getFullYear();
    const difference = +new Date(`${year}-06-19T19:00:00`) - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  return (
    <section className={styles.countdownSection}>
      <div className={`${styles.timer} cinzel-text`}>
        <div className={styles.timeUnit}>
          <span className={styles.number}>{String(timeLeft.days).padStart(2, '0')}</span>
          <span className={`${styles.label} sans-text`}>Days</span>
        </div>
        <div className={styles.separator}>:</div>
        <div className={styles.timeUnit}>
          <span className={styles.number}>{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className={`${styles.label} sans-text`}>Hours</span>
        </div>
        <div className={styles.separator}>:</div>
        <div className={styles.timeUnit}>
          <span className={styles.number}>{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className={`${styles.label} sans-text`}>Minutes</span>
        </div>
        <div className={styles.separator}>:</div>
        <div className={styles.timeUnit}>
          <span className={styles.number}>{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className={`${styles.label} sans-text`}>Seconds</span>
        </div>
      </div>
    </section>
  );
};
