import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', minHeight: '80vh' }}>
        <section className="section" aria-label="Privacy Policy">
          <div className="section-inner" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', background: 'rgba(255,255,255,0.03)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>← Back to Home</Link>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#fff' }}>Privacy Policy</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Last Updated: June 2026</p>
            
            <div style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>1. Information We Collect</h3>
              <p>We collect information that you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us. This may include your name, email address, company details, and project requirements.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>2. How We Use Your Information</h3>
              <p>We use the information we collect to provide, maintain, and improve our services, to respond to your inquiries, and to send you technical notices or updates related to your infrastructure.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>3. Data Security</h3>
              <p>We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is ever fully secure.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>4. Sharing of Information</h3>
              <p>We do not share your personal information with third parties except as necessary to provide our services, comply with the law, or protect our rights.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>5. Contact Us</h3>
              <p>If you have any questions about this Privacy Policy, please contact us at devopsforge99745@gmail.com.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
