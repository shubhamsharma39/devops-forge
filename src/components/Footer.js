'use client';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Services: ['AWS Infrastructure', 'Cloud Migration', 'Docker & K8s', 'CI/CD Pipelines', 'Security Hardening', 'Cost Optimization'],
  Technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana'],
  Company: ['Case Studies', 'Process', 'Free Consultation', 'Blog', 'Contact'],
};

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href) => {
    const target = href === 'Contact' ? '#contact' : href === 'Case Studies' ? '#case-studies' : null;
    if (target) document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="neon-line" style={{ marginBottom: 0 }} />

      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <div className={styles.logoIcon} style={{ background: 'transparent' }}>
              <img src="/logo.png" alt="DevOpsForge Logo" width="36" height="36" style={{ borderRadius: '8px' }} />
            </div>
            <span className={styles.logoText}>DevOps<span className={styles.accent}>Forge</span></span>
          </div>
          <p className={styles.tagline}>
            Secure. Automate. Scale.<br />
            Premium cloud infrastructure for modern businesses.
          </p>
          <div className={styles.socials}>
            {[
              { label: 'LinkedIn', icon: 'in', href: 'https://linkedin.com' },
              { label: 'Twitter', icon: '𝕏', href: 'https://twitter.com' },
              { label: 'Instagram', icon: 'IG', href: 'https://instagram.com/devops.forge' },
              { label: 'Email', icon: '✉', href: 'mailto:devopsforge99745@gmail.com' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <div key={group} className={styles.group}>
            <h4 className={styles.groupTitle}>{group}</h4>
            <ul>
              {links.map(link => (
                <li key={link}>
                  <button onClick={() => handleNav(link)} className={styles.footerLink}>
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p>© {year} DevOpsForge. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/cookie-policy">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
