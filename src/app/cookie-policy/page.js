import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function CookiePolicy() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', minHeight: '80vh' }}>
        <section className="section" aria-label="Cookie Policy">
          <div className="section-inner" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', background: 'rgba(255,255,255,0.03)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>← Back to Home</Link>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#fff' }}>Cookie Policy</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Last Updated: June 2026</p>
            
            <div style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>1. What Are Cookies</h3>
              <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>2. How We Use Cookies</h3>
              <p>We use cookies to understand how you interact with our website, to improve our services, and to provide a better user experience. This includes essential cookies required for the site to function, as well as analytical cookies to track site traffic.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>3. Types of Cookies We Use</h3>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li style={{ marginBottom: '10px' }}><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
                <li style={{ marginBottom: '10px' }}><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the website by collecting and reporting information anonymously.</li>
              </ul>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>4. Managing Cookies</h3>
              <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
