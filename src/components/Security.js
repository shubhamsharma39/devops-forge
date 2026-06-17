'use client';
import { useState } from 'react';
import styles from './Security.module.css';

const FEATURES = [
  { id: 'iam',     icon: '👤', title: 'IAM Security',         color: '#60a5fa', desc: 'Least-privilege IAM roles, MFA enforcement, permission boundaries, and access analyzer.' },
  { id: 'vpc',     icon: '🌐', title: 'VPC Security',         color: '#34d399', desc: 'Private subnets, NAT gateways, VPC flow logs, and network isolation by design.' },
  { id: 'sg',      icon: '🔒', title: 'Security Groups',      color: '#a78bfa', desc: 'Zero-trust security group rules — only necessary ports open, no 0.0.0.0/0.' },
  { id: 'waf',     icon: '🛡', title: 'WAF Protection',       color: '#fbbf24', desc: 'AWS WAF with custom rules, managed rule groups, and bot control enabled.' },
  { id: 'trail',   icon: '📋', title: 'CloudTrail Auditing',  color: '#f87171', desc: 'All API calls logged, CloudWatch alarms for anomalous activity, audit-ready.' },
  { id: 'guard',   icon: '🔍', title: 'GuardDuty Monitoring', color: '#06b6d4', desc: 'ML-powered threat detection, automated alerting, and incident response playbooks.' },
  { id: 'backup',  icon: '💾', title: 'Backup Strategy',      color: '#c084fc', desc: 'Automated cross-region backups, retention policies, and regular restore testing.' },
  { id: 'dr',      icon: '🔄', title: 'Disaster Recovery',    color: '#34d399', desc: 'Multi-region failover, RTO < 1hr, RPO < 1hr, documented and tested runbooks.' },
];

export default function Security() {
  const [active, setActive] = useState('iam');
  const activeFeature = FEATURES.find(f => f.id === active);

  return (
    <section className="section" id="security" aria-label="Cloud security"
      style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(248,113,113,0.05) 0%, transparent 50%)' }}>
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">🛡 Security First</div>
          <h2 className="section-title">
            Enterprise-Grade <span className="gradient-text">Cloud Security</span>
          </h2>
          <p className="section-subtitle">
            Every infrastructure we build is hardened from the ground up — compliance, monitoring, and zero-trust by default.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Shield visual */}
          <div className={styles.shieldWrap} aria-hidden="true">
            <div className={styles.shieldOuter}>
              <div className={styles.shieldRing1} />
              <div className={styles.shieldRing2} />
              <div className={styles.shieldCore}>
                <svg width="60" height="72" viewBox="0 0 60 72" fill="none">
                  <path d="M30 4L4 14v20c0 17 11.3 32.5 26 38 14.7-5.5 26-21 26-38V14L30 4z"
                    stroke="url(#sg)" strokeWidth="2" fill="rgba(59,130,246,0.1)" />
                  <path d="M20 36l7 7 13-13" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="sg" x1="4" y1="4" x2="56" y2="72">
                      <stop stopColor="#3b82f6" /><stop offset="1" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className={styles.shieldLabel} style={{ color: activeFeature?.color }}>{activeFeature?.title}</span>
              </div>

              {/* Orbiting feature icons */}
              {FEATURES.map((f, i) => {
                const angle = (i / FEATURES.length) * 360;
                const rad = (angle * Math.PI) / 180;
                const r = 130;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                return (
                  <button
                    key={f.id}
                    className={`${styles.orbitNode} ${active === f.id ? styles.orbitActive : ''}`}
                    style={{ transform: `translate(${x}px, ${y}px)`, '--nodeColor': f.color }}
                    onClick={() => setActive(f.id)}
                    aria-label={f.title}
                    title={f.title}
                  >
                    <span>{f.icon}</span>
                  </button>
                );
              })}
            </div>

            {/* Active feature info */}
            {activeFeature && (
              <div className={styles.featureInfo}>
                <h4 style={{ color: activeFeature.color }}>{activeFeature.title}</h4>
                <p>{activeFeature.desc}</p>
              </div>
            )}
          </div>

          {/* Feature list */}
          <div className={styles.features}>
            {FEATURES.map((f) => (
              <button
                key={f.id}
                className={`${styles.featureItem} ${active === f.id ? styles.featureActive : ''}`}
                onClick={() => setActive(f.id)}
                style={{ '--accent': f.color }}
                aria-pressed={active === f.id}
              >
                <span className={styles.featureIcon} style={{ color: f.color, background: `${f.color}15`, borderColor: `${f.color}30` }}>
                  {f.icon}
                </span>
                <div>
                  <div className={styles.featureTitle}>{f.title}</div>
                  <div className={styles.featureDesc}>{f.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
