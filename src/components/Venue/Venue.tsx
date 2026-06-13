import React from 'react';
import styles from './Venue.module.css';

export const Venue: React.FC = () => {
  return (
    <section className={styles.venueSection}>
      <h2 className={`${styles.title} script-text`}>The Celebration</h2>
      
      <div className={styles.card}>
        <div className={styles.mapContainer}>
          <iframe
            title="Chinni Ona Restaurant Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11986.096739798488!2d69.2132!3d41.3111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE4JzQwLjAiTiA2OcKwMTInNDcuNSJF!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
            loading="lazy"
          ></iframe>
        </div>
        
        <div className={styles.details}>
          <h3 className={`${styles.restaurantName} serif-text`}>Chinni Ona Restaurant</h3>
          <p className={`${styles.address} sans-text`}>
            Tashkent, Uzbekistan<br/>
            Navoi Street, 10A
          </p>
        </div>
        
        <button className={`${styles.button} cinzel-text`}>
          Get Directions
        </button>
      </div>
    </section>
  );
};
