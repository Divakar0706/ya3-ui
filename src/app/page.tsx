import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Subscriptions from '../components/Subscriptions';
import PreOrder from '../components/PreOrder';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Subscriptions />
      <PreOrder />
      
      <footer style={{
        padding: '3rem 0',
        textAlign: 'center',
        background: '#0f0c08',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: '0.9rem'
      }}>
        <p>© 2026 ya3kitchen. All rights reserved.</p>
      </footer>
    </main>
  );
}
