import React from 'react';
import styles from './components.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`${styles.container} ${styles.navContent}`}>
        <a href="/" className={styles.logo}>
          ya3<span>KITCHEN</span>
        </a>
        <div className={styles.navLinks}>
          <a href="#hero" className={styles.navLink}>Home</a>
          <a href="#subscriptions" className={styles.navLink}>Subscriptions</a>
          <a href="#preorder" className={styles.navLink}>Menu Schedule</a>
        </div>
        <a href="#preorder" className={styles.btnPrimary}>View Menu</a>
      </div>
    </nav>
  );
}
