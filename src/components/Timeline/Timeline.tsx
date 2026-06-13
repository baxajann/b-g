import React, { useEffect, useRef } from 'react';
import styles from './Timeline.module.css';

const events = [
  { time: '10:00', event: "Bride's Departure" },
  { time: '16:00', event: "Wedding Photoshoot" },
  { time: '19:00', event: "Arrival at Chinni Ona Restaurant" },
  { time: '21:00', event: "Kelin Salom Ceremony" },
];

export const Timeline: React.FC = () => {
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.2 }
    );

    timelineRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.timelineSection}>
      <h2 className={`${styles.title} script-text`}>Wedding Journey</h2>
      <div className={styles.timeline}>
        {events.map((item, index) => (
          <div 
            key={index} 
            className={styles.timelineItem} 
            ref={(el) => (timelineRefs.current[index] = el)}
          >
            <div className={`${styles.timeContainer} cinzel-text`}>
              <div className={styles.time}>{item.time}</div>
            </div>
            <div className={styles.marker} />
            <div className={`${styles.contentContainer} serif-text`}>
              <div className={styles.content}>{item.event}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
