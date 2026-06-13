import React, { useState } from 'react';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const [lang, setLang] = useState<'UZ' | 'RU' | 'EN'>('UZ');

  return (
    <section className={styles.hero}>
      <div className={styles.contentArea}>
        <div className={styles.languageSelector}>
          <span 
            className={`${styles.langOption} ${lang === 'UZ' ? styles.active : ''}`}
            onClick={() => setLang('UZ')}
          >
            UZ
          </span>
          <span>|</span>
          <span 
            className={`${styles.langOption} ${lang === 'RU' ? styles.active : ''}`}
            onClick={() => setLang('RU')}
          >
            RU
          </span>
          <span>|</span>
          <span 
            className={`${styles.langOption} ${lang === 'EN' ? styles.active : ''}`}
            onClick={() => setLang('EN')}
          >
            EN
          </span>
        </div>

        <h2 className={`${styles.arabicVerse} cinzel-text`}>
          وَخَلَقْنَاكُمْ أَزْوَاجًا
        </h2>

        <div className={`${styles.translation} sans-text`}>
          <span>Мы сотворили вас парами</span>
          <span>Biz sizlarni juft-juft qilib yaratdik</span>
        </div>

        <h1 className={`${styles.names} script-text`}>
          Bakhodir & Gulrukh
        </h1>

        <div className={`${styles.details} cinzel-text`}>
          <span>June 19 | 19:00</span>
          <span className={styles.venue}>Chinni Ona Restaurant</span>
        </div>
        
        {/* Simple SVG ornament */}
        <svg className={styles.ornament} viewBox="0 0 100 20" fill="var(--color-olive)">
          <path d="M50 0 L55 10 L65 10 L57 15 L60 20 L50 16 L40 20 L43 15 L35 10 L45 10 Z" />
          <circle cx="20" cy="10" r="2" />
          <circle cx="80" cy="10" r="2" />
          <path d="M0 10 L15 10" stroke="var(--color-olive)" strokeWidth="1" />
          <path d="M85 10 L100 10" stroke="var(--color-olive)" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
};
