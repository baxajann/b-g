import React, { useState, useEffect } from 'react';
import styles from './Envelope.module.css';

interface EnvelopeProps {
  onComplete: () => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ onComplete }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isRising, setIsRising] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const handleOpen = () => {
    if (isUnlocked) return;
    setIsUnlocked(true);
    
    // Sequence of animations
    setTimeout(() => {
      setIsOpen(true);
    }, 600);

    setTimeout(() => {
      setIsRising(true);
    }, 1800);

    setTimeout(() => {
      setIsExpanded(true);
    }, 3200);

    setTimeout(() => {
      setIsHidden(true);
      onComplete();
    }, 4500);
  };

  return (
    <div className={`${styles.envelopeContainer} ${isHidden ? styles.hidden : ''}`}>
      <div className={`${styles.envelopeWrapper} ${styles.cameraGliding}`}>
        {/* Back of Envelope */}
        <div className={styles.envelopeBack}>
          <div className={styles.paperTexture} />
        </div>

        {/* The Card */}
        <div 
          className={`${styles.card} ${isRising ? styles.cardRise : ''} ${isExpanded ? styles.cardExpand : ''}`}
        >
          <div className={styles.cardContent}>
             {/* We will render the hero content or part of the app here, 
                 or the App will take over once onComplete fires */}
             {isExpanded && (
               <h1 className="script-text" style={{ fontSize: '4rem', color: 'var(--color-olive)' }}>
                 Bakhodir & Gulrukh
               </h1>
             )}
          </div>
          <div className={styles.paperTexture} />
        </div>

        {/* Front Flaps */}
        {!isExpanded && (
          <>
            <div className={styles.envelopeFront}>
              <div className={styles.flapLeft}>
                <div className={styles.paperTexture} />
              </div>
              <div className={styles.flapRight}>
                <div className={styles.paperTexture} />
              </div>
              <div className={styles.flapBottom}>
                <div className={styles.paperTexture} />
              </div>
            </div>

            {/* Top Flap */}
            <div className={`${styles.flapTop} ${isOpen ? styles.open : ''}`}>
              <div className={styles.paperTexture} />
              
              {/* Wax Seal */}
              <div 
                className={`${styles.waxSeal} ${isUnlocked ? styles.unlocked : ''}`}
                onClick={handleOpen}
              >
                <div className={styles.sealTop}>
                  <span className={styles.sealTextTop}>B</span>
                </div>
                <div className={styles.sealBottom}>
                  <span className={styles.sealTextBottom}>&G</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
