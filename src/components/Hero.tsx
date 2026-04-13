import React from 'react';
import styles from './components.module.css';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroBg}>
        <img src="/hero_bg_south.png" alt="Delicious authentic South Indian food" />
        <div className={styles.heroOverlay}></div>
      </div>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Authentic Taste</span>
          <h1 className={styles.title}>
            Thoothukudi's <span className={styles.titleHighlight}>Finest</span> Kitchen.
          </h1>
          <p className={styles.subtitle}>
            Premium South Indian cloud kitchen. Fresh local spices, traditional recipes, and a passion for incredible Tamil Nadu flavors, delivered right to your door.
          </p>
          <div className={styles.heroButtons}>
            <a href="#preorder" className={styles.btnPrimary}>Pre-Order Now</a>
            <a href="#subscriptions" className={styles.btnSecondary}>View Subs</a>
          </div>
        </div>
      </div>
    </section>
  );
}
