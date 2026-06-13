import React from 'react';
import styles from './Cake.module.css';

export const Cake: React.FC = () => {
  return (
    <section className={styles.cakeSection}>
      <div className={styles.cakeContainer}>
        <div className={styles.glow} />
        <img 
          src="/luxury_wedding_cake.png"
          alt="Luxury Wedding Cake"
          className={styles.cakeImage}
        />
      </div>
    </section>
  );
};
