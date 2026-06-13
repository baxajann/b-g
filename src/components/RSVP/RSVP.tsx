import React, { useState } from 'react';
import styles from './RSVP.module.css';

export const RSVP: React.FC = () => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('RSVP Submitted successfully!');
    setName('');
    setAttendance(null);
  };

  return (
    <section className={styles.rsvpSection}>
      <h2 className={`${styles.title} script-text`}>R.S.V.P</h2>
      <p className={`${styles.subtitle} sans-text`}>We would love to celebrate with you</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <input 
            type="text" 
            className={`${styles.input} serif-text`} 
            placeholder="Ism va Familiyangiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.optionsGroup}>
          <label className={`${styles.radioLabel} sans-text`}>
            <input 
              type="radio" 
              name="attendance" 
              value="yes" 
              className={styles.radioInput}
              checked={attendance === 'yes'}
              onChange={() => setAttendance('yes')}
              required
            />
            Albatta boraman
          </label>
          <label className={`${styles.radioLabel} sans-text`}>
            <input 
              type="radio" 
              name="attendance" 
              value="no" 
              className={styles.radioInput}
              checked={attendance === 'no'}
              onChange={() => setAttendance('no')}
              required
            />
            Afsuski, bora olmayman
          </label>
        </div>

        <button type="submit" className={`${styles.submitButton} cinzel-text`}>
          Confirm Attendance
        </button>
      </form>
    </section>
  );
};
