import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', minHeight: '80vh' }}>
        <section className="section" aria-label="Terms of Service">
          <div className="section-inner" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', background: 'rgba(255,255,255,0.03)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>← Back to Home</Link>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#fff' }}>Terms of Service</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Last Updated: June 2026</p>
            
            <div style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>1. Acceptance of Terms</h3>
              <p>By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>2. Services Provided</h3>
              <p>DevOpsForge provides cloud infrastructure setup, cloud migration, CI/CD pipelines, security hardening, and related DevOps consulting services. The scope of work will be defined in a separate agreement or statement of work.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>3. Confidentiality</h3>
              <p>We agree to keep all your proprietary information and infrastructure details confidential. We are open to signing Non-Disclosure Agreements (NDAs) prior to technical discussions.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>4. Limitation of Liability</h3>
              <p>In no event shall DevOpsForge, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.</p>

              <h3 style={{ color: '#fff', marginTop: '30px', marginBottom: '10px' }}>5. Changes to Terms</h3>
              <p>We reserve the right to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
