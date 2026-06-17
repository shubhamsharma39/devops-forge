'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './WhyUs.module.css';

const METRICS = [
  { icon: '🎯', value: '99.99', suffix: '%', label: 'Uptime Focus', desc: 'Redundant architecture, health checks, and auto-failover by default.' },
  { icon: '🛡', value: 'Zero', suffix: '', label: 'Breach Policy', desc: 'Security-first design: least-privilege IAM, encryption at rest and in transit.' },
  { icon: '⚡', value: '80', suffix: '%', label: 'Faster Deploys', desc: 'CI/CD pipelines reduce manual deployment time dramatically.' },
  { icon: '💾', value: 'RPO', suffix: '<1hr', label: 'Disaster Recovery', desc: 'Cross-region backups and tested runbooks for rapid recovery.' },
  { icon: '💰', value: '40', suffix: '%', label: 'Cost Savings', desc: 'Rightsizing, Spot instances, and Reserved capacity cut cloud bills.' },
  { icon: '📊', value: '24/7', suffix: '', label: 'Monitoring', desc: 'Real-time dashboards, anomaly alerts, and on-call support.' },
];

function AnimatedStat({ value, suffix }) {
  const [displayed, setDisplayed] = useState('0');
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const num = parseFloat(value);
          if (isNaN(num)) { setDisplayed(value); return; }
          let start = 0;
          const duration = 1500;
          const step = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayed((eased * num).toFixed(num % 1 !== 0 ? 2 : 0));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref} className={styles.statVal}>{displayed}{suffix}</span>;
}

export default function WhyUs() {
  return (
    <section className="section" id="why-us" aria-label="Why choose us" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.07) 0%, transparent 60%)' }}>
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">✨ Why DevOpsForge</div>
          <h2 className="section-title">
            Infrastructure That <span className="gradient-text">Never Sleeps</span>
          </h2>
          <p className="section-subtitle">
            Every project is built with production-grade reliability, security, and performance from day one.
          </p>
        </div>

        <div className={styles.grid}>
          {METRICS.map((m) => (
            <div key={m.label} className={`glass-card ${styles.card}`}>
              <div className={styles.iconWrap}>{m.icon}</div>
              <div className={styles.statRow}>
                <AnimatedStat value={m.value} suffix={m.suffix} />
              </div>
              <h3 className={styles.label}>{m.label}</h3>
              <p className={styles.desc}>{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className={styles.trustBar}>
          {['Startups', 'SaaS Companies', 'E-Commerce', 'Enterprises', 'Agencies', 'CTOs & Founders'].map((t) => (
            <div key={t} className={styles.trustItem}>
              <span className={styles.trustDot} />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
