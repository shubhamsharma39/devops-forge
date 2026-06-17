'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Stack', href: '#stack' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#" className={styles.logo} aria-label="DevOpsForge home">
          <div className={styles.logoIcon} style={{ background: 'transparent' }}>
            <img src="/logo.png" alt="DevOpsForge Logo" width="36" height="36" style={{ borderRadius: '8px' }} />
          </div>
          <span className={styles.logoText}>DevOps<span className={styles.logoAccent}>Forge</span></span>
        </a>

        {/* Desktop nav */}
        <nav className={styles.links} aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <button key={l.href} onClick={() => handleNav(l.href)} className={styles.link}>
              {l.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className={styles.actions}>
          <button onClick={() => handleNav('#contact')} className="btn-primary" id="nav-cta-btn">
            Free Consultation
          </button>
          <button
            className={styles.burger}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className={`${styles.burgerLine} ${mobileOpen ? styles.open : ''}`} />
            <span className={`${styles.burgerLine} ${mobileOpen ? styles.open : ''}`} />
            <span className={`${styles.burgerLine} ${mobileOpen ? styles.open : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ''}`} aria-hidden={!mobileOpen}>
        {NAV_LINKS.map((l) => (
          <button key={l.href} onClick={() => handleNav(l.href)} className={styles.mobileLink}>
            {l.label}
          </button>
        ))}
        <button onClick={() => handleNav('#contact')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
          Free Consultation
        </button>
      </div>
    </header>
  );
}
