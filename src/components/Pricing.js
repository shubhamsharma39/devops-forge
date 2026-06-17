'use client';
import styles from './Pricing.module.css';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    badge: null,
    price: '$799',
    period: '/project',
    color: '#60a5fa',
    desc: 'Perfect for early-stage startups that need a solid cloud foundation fast.',
    features: [
      'AWS account setup & IAM configuration',
      '1 environment (production)',
      'Basic CI/CD pipeline (GitHub Actions)',
      'Docker containerization',
      'Nginx reverse proxy + SSL',
      'CloudWatch basic monitoring',
      'Security group hardening',
      '2 weeks delivery',
      'Email support',
    ],
    cta: 'Get Started',
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular',
    price: '$2,499',
    period: '/project',
    color: '#a78bfa',
    desc: 'For scaling SaaS and e-commerce platforms that need reliability and automation.',
    features: [
      'Everything in Starter',
      '3 environments (dev/staging/prod)',
      'Kubernetes cluster setup',
      'Full CI/CD with testing & staging gates',
      'Auto-scaling & load balancing',
      'Prometheus + Grafana monitoring',
      'GuardDuty + WAF security',
      'Database HA setup (RDS Multi-AZ)',
      'Backup & disaster recovery',
      'Cost optimization report',
      '4 weeks delivery',
      'Slack + priority support',
    ],
    cta: 'Most Popular — Start Now',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: null,
    price: 'Custom',
    period: 'pricing',
    color: '#34d399',
    desc: 'Fully bespoke infrastructure for complex, high-traffic, or regulated environments.',
    features: [
      'Everything in Growth',
      'Multi-region architecture',
      'SOC2 / compliance readiness',
      'Custom Terraform modules',
      'Service mesh (Istio)',
      'Advanced security posture',
      'Dedicated DevOps engineer',
      'SLA-backed uptime guarantee',
      'Monthly infrastructure review',
      'On-call incident response',
      'Custom delivery timeline',
      '24/7 dedicated Slack support',
    ],
    cta: "Let's Talk",
  },
];

export default function Pricing() {
  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section" id="pricing" aria-label="Pricing">
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">💎 Pricing</div>
          <h2 className="section-title">
            Transparent <span className="gradient-text">Pricing Plans</span>
          </h2>
          <p className="section-subtitle">
            No hidden fees, no surprises. Fixed-price projects with clear deliverables and timelines.
          </p>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`glass-card ${styles.plan} ${plan.badge ? styles.popular : ''}`}
              style={{ '--accent': plan.color }}
            >
              {plan.badge && (
                <div className={styles.popularBadge} style={{ background: plan.color }}>
                  ⭐ {plan.badge}
                </div>
              )}

              <div className={styles.planHeader}>
                <h3 className={styles.planName} style={{ color: plan.color }}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.desc}</p>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.period}>{plan.period}</span>
                </div>
              </div>

              <div className={styles.divider} style={{ background: `linear-gradient(90deg, ${plan.color}, transparent)` }} />

              <ul className={styles.features} aria-label={`${plan.name} plan features`}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.check} style={{ color: plan.color }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={styles.cta}
                style={plan.badge
                  ? { background: `linear-gradient(135deg, ${plan.color}, #60a5fa)`, color: '#fff', boxShadow: `0 8px 30px ${plan.color}40` }
                  : { border: `1px solid ${plan.color}50`, color: plan.color }
                }
                onClick={handleContact}
                id={`pricing-cta-${plan.id}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className={styles.note}>
          💡 All plans include a <strong>free 30-minute consultation</strong> and a detailed infrastructure proposal before any commitment.
        </p>
      </div>
    </section>
  );
}
