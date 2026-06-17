'use client';
import styles from './CaseStudies.module.css';

const CASES = [
  {
    id: 'startup-aws',
    tag: 'Cloud Migration',
    color: '#60a5fa',
    title: 'Startup Migration to AWS',
    client: 'Series-A SaaS Startup',
    stack: ['AWS', 'EC2', 'RDS', 'CloudFront', 'Route53'],
    results: [
      { icon: '⚡', value: '80%', label: 'Faster Deployments' },
      { icon: '📈', value: '99.9%', label: 'Uptime Achieved' },
      { icon: '💰', value: '35%', label: 'Cost Reduction' },
    ],
    desc: 'Migrated a monolithic application from bare-metal servers to a fully managed AWS infrastructure with auto-scaling, RDS Multi-AZ, and CDN delivery — all with zero downtime.',
    highlights: ['Blue/green deployment strategy', 'CI/CD via GitHub Actions', 'CloudWatch monitoring + alerts'],
  },
  {
    id: 'docker-legacy',
    tag: 'Containerization',
    color: '#0DB7ED',
    title: 'Dockerized Legacy Application',
    client: 'E-Commerce Platform',
    stack: ['Docker', 'Kubernetes', 'Nginx', 'Redis', 'PostgreSQL'],
    results: [
      { icon: '🚀', value: '10×', label: 'Release Frequency' },
      { icon: '⬇', value: '60%', label: 'Downtime Reduction' },
      { icon: '📦', value: '100%', label: 'Env Parity' },
    ],
    desc: 'Containerized a 5-year-old PHP monolith into modular Docker microservices, deployed on Kubernetes with Helm charts, enabling the team to ship new features daily instead of weekly.',
    highlights: ['Multi-stage Dockerfiles', 'Kubernetes HPA autoscaling', 'Redis session caching'],
  },
  {
    id: 'security-hardening',
    tag: 'Security',
    color: '#f87171',
    title: 'Cloud Security Hardening',
    client: 'FinTech Enterprise',
    stack: ['IAM', 'GuardDuty', 'WAF', 'CloudTrail', 'Terraform'],
    results: [
      { icon: '🛡', value: 'SOC2', label: 'Compliance Achieved' },
      { icon: '🔍', value: '100%', label: 'Audit Coverage' },
      { icon: '⚠', value: '0', label: 'Critical Findings' },
    ],
    desc: 'Implemented comprehensive AWS security posture for a FinTech company — least-privilege IAM, network segmentation, WAF rules, GuardDuty threat detection, and full audit trail.',
    highlights: ['IAM least-privilege policies', 'VPC network segmentation', 'Automated backup & DR testing'],
  },
];

export default function CaseStudies() {
  return (
    <section className="section" id="case-studies" aria-label="Case studies"
      style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.07) 0%, transparent 60%)' }}>
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">📁 Case Studies</div>
          <h2 className="section-title">
            Real Projects. <span className="gradient-text">Real Results.</span>
          </h2>
          <p className="section-subtitle">
            See how we've transformed infrastructure for startups and enterprises across industries.
          </p>
        </div>

        <div className={styles.grid}>
          {CASES.map((c) => (
            <article key={c.id} className={`glass-card ${styles.card}`} style={{ '--accent': c.color }}>
              <div className={styles.cardTop}>
                <span className={styles.tag} style={{ color: c.color, background: `${c.color}15`, borderColor: `${c.color}35` }}>
                  {c.tag}
                </span>
                <span className={styles.client}>{c.client}</span>
              </div>

              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.desc}>{c.desc}</p>

              <div className={styles.results}>
                {c.results.map((r) => (
                  <div key={r.label} className={styles.result}>
                    <span className={styles.resultIcon}>{r.icon}</span>
                    <span className={styles.resultVal} style={{ color: c.color }}>{r.value}</span>
                    <span className={styles.resultLabel}>{r.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.highlights}>
                {c.highlights.map((h) => (
                  <div key={h} className={styles.highlight}>
                    <span style={{ color: c.color }}>✓</span> {h}
                  </div>
                ))}
              </div>

              <div className={styles.stack}>
                {c.stack.map((s) => (
                  <span key={s} className={styles.stackTag}>{s}</span>
                ))}
              </div>

              <div className={styles.bottomBorder} style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
