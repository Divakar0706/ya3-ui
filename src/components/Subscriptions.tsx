import React from 'react';
import styles from './components.module.css';

const plans = [
  {
    name: 'Breakfast',
    price: '₹1800',
    period: '/month',
    features: ['Warm, simple, homely breakfast just for you 💛', 'Daily Morning Delivery'],
    popular: false,
  },
  {
    name: 'Lunch',
    price: '₹2400',
    period: '/month',
    features: ['Midday meals that feel like amma veetu sapadu ❤️', 'Daily Afternoon Delivery'],
    popular: true,
  },
  {
    name: 'Dinner',
    price: '₹1800',
    period: '/month',
    features: ['Peaceful dinner to end a busy day 🌙', 'Daily Evening Delivery'],
    popular: false,
  }
];

export default function Subscriptions() {
  return (
    <section id="subscriptions" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Feels like <span className={styles.titleHighlight}>a Mom's food</span></h2>
          <p className={styles.sectionSubtitle}>
            Ya3 Kitchen - Delivery available at your door step. Contact: 9677984181, 8754112132
          </p>
        </div>
        
        <div className={styles.plansGrid}>
          {plans.map((plan, i) => (
            <div key={i} className={`${styles.planCard} ${plan.popular ? styles.popularPlan : ''}`}>
              {plan.popular && <div className={styles.popularBadge}>MOST POPULAR</div>}
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.planPrice}>
                {plan.price}<span>{plan.period}</span>
              </div>
              <ul className={styles.planFeatures}>
                {plan.features.map((feature, j) => (
                  <li key={j}>{feature}</li>
                ))}
              </ul>
              <button style={{ width: '100%', marginTop: 'auto' }} className={plan.popular ? styles.btnPrimary : styles.btnSecondary}>
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
