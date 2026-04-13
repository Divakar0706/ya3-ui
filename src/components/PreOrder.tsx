"use client";

import React from 'react';
import styles from './components.module.css';

const weeklyMenu = [
  {
    dayEn: "Sunday", dayTa: "ஞாயிறு",
    breakfast: { ta: "பூரி கிழங்கு", en: "Poori Kizhangu" },
    lunch: { ta: "சிக்கன் பிரியாணி / சோறு சிக்கன் குழம்பு கூட்டு ரசம்", en: "Chicken Biryani / Rice Chicken Curry, Kootu, Rasam" },
    dinner: { ta: "தோசை சாம்பார் சட்னி", en: "Dosa, Sambar, Chutney" }
  },
  {
    dayEn: "Monday", dayTa: "திங்கள்",
    breakfast: { ta: "ஆப்பம் சாம்பார் சட்னி", en: "Appam, Sambar, Chutney" },
    lunch: { ta: "சோறு புளிக்குழம்பு (மொச்சை, உருண்டை), கூட்டு, மோர்", en: "Rice, Puli Kuzhambu (Mochai, Urundai), Kootu, Buttermilk" },
    dinner: { ta: "இட்லி சாம்பார் சட்னி", en: "Idli, Sambar, Chutney" }
  },
  {
    dayEn: "Tuesday", dayTa: "செவ்வாய்",
    breakfast: { ta: "ரவா கிச்சடி / சேமியா கிச்சடி, சட்னி", en: "Rava / Semiya Kichadi, Chutney" },
    lunch: { ta: "சோறு சாம்பார் கூட்டு மோர்", en: "Rice, Sambar, Kootu, Buttermilk" },
    dinner: { ta: "சப்பாத்தி குருமா", en: "Chapathi, Kurma" }
  },
  {
    dayEn: "Wednesday", dayTa: "புதன்",
    breakfast: { ta: "பொங்கல் சாம்பார் சட்னி", en: "Pongal, Sambar, Chutney" },
    lunch: { ta: "சோறு மீன் குழம்பு கூட்டு ரசம்", en: "Rice, Fish Curry, Kootu, Rasam" },
    dinner: { ta: "இடியாப்பம் குருமா", en: "Idiyappam, Kurma" }
  },
  {
    dayEn: "Thursday", dayTa: "வியாழன்",
    breakfast: { ta: "இட்லி சாம்பார் சட்னி", en: "Idli, Sambar, Chutney" },
    lunch: { ta: "சோறு முட்டை குழம்பு கூட்டு ரசம்", en: "Rice, Egg Curry, Kootu, Rasam" },
    dinner: { ta: "தோசை கார சட்னி", en: "Dosa, Kara Chutney" }
  },
  {
    dayEn: "Friday", dayTa: "வெள்ளி",
    breakfast: { ta: "ஆப்பம் கொண்டை கடலை", en: "Appam, Kondakadalai Curry" },
    lunch: { ta: "சோறு சாம்பார் கூட்டு மோர்", en: "Rice, Sambar, Kootu, Buttermilk" },
    dinner: { ta: "சப்பாத்தி குருமா", en: "Chapathi, Kurma" }
  },
  {
    dayEn: "Saturday", dayTa: "சனி",
    breakfast: { ta: "தோசை முட்டை கறி", en: "Dosa, Egg Curry" },
    lunch: { ta: "சோறு புளிக்குழம்பு (வெங்காயம், வெள்ளைப்பூண்டு, கத்தரிக்காய்), கூட்டு, ரசம்", en: "Rice, Puli Kuzhambu (Onion, Garlic, Brinjal), Kootu, Rasam" },
    dinner: { ta: "இட்லி சாம்பார் சட்னி", en: "Idli, Sambar, Chutney" }
  }
];

export default function PreOrder() {
  return (
    <section id="preorder" className={styles.section} style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className={styles.container} style={{ maxWidth: '1400px' }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Weekly <span className={styles.titleHighlight}>Menu schedule</span></h2>
          <p className={styles.sectionSubtitle}>
            Explore our daily offerings in both English and Tamil.
          </p>
        </div>
        
        <div className={styles.menuTableContainer} style={{ overflowX: 'auto', background: 'rgba(255,255,255,0.03)', borderRadius: '15px', padding: '1rem' }}>
          <table style={{ width: '100%', minWidth: '900px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(253, 184, 19, 0.1)', color: '#fdb813' }}>
                <th style={{ padding: '1.5rem', fontSize: '1.2rem', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>தினம் / Day</th>
                <th style={{ padding: '1.5rem', fontSize: '1.2rem', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>காலை / Breakfast</th>
                <th style={{ padding: '1.5rem', fontSize: '1.2rem', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>மதியம் / Lunch</th>
                <th style={{ padding: '1.5rem', fontSize: '1.2rem', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>இரவு / Dinner</th>
              </tr>
            </thead>
            <tbody>
              {weeklyMenu.map((day, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '1.5rem', fontWeight: 'bold' }}>
                    <div style={{ color: '#cc0000', fontSize: '1.2rem', marginBottom: '4px' }}>{day.dayTa}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>{day.dayEn}</div>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{day.breakfast.ta}</div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{day.breakfast.en}</div>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{day.lunch.ta}</div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{day.lunch.en}</div>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{day.dinner.ta}</div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{day.dinner.en}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
