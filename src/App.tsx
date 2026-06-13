import React, { useState, useEffect } from 'react';
import styles from './App.module.css';
import { Envelope } from './components/Envelope/Envelope';
import { Hero } from './components/Hero/Hero';
import { Cake } from './components/Cake/Cake';
import { Countdown } from './components/Countdown/Countdown';
import { Timeline } from './components/Timeline/Timeline';
import { Venue } from './components/Venue/Venue';
import { RSVP } from './components/RSVP/RSVP';

function App() {
  const [envelopeComplete, setEnvelopeComplete] = useState(false);

  useEffect(() => {
    if (envelopeComplete) {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'auto';
    } else {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    }
  }, [envelopeComplete]);

  return (
    <div className={styles.app}>
      {!envelopeComplete && (
        <Envelope onComplete={() => setEnvelopeComplete(true)} />
      )}
      
      {/* Main Content is hidden until Envelope finishes its opening sequence */}
      <main className={`${styles.mainContent} ${envelopeComplete ? styles.visible : ''}`}>
        {/* Only render these when complete or close to complete so animations trigger right */}
        {envelopeComplete && (
          <>
            <Hero />
            <Cake />
            <Countdown />
            <Timeline />
            <Venue />
            <RSVP />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
