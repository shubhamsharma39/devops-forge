'use client';
import styles from './Testimonials.module.css';

const TESTIMONIALS = [
  {
    name: 'Marcus Chen',
    role: 'CTO, NovaSaaS',
    avatar: 'MC',
    color: '#60a5fa',
    company: 'Nova',
    stars: 5,
    text: "DevOpsForge transformed our entire deployment process. We went from 3-hour manual deploys to 8-minute automated pipelines. The AWS setup is rock-solid — we haven't had a single production incident in 6 months.",
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, ShopStream',
    avatar: 'PS',
    color: '#34d399',
    company: 'ShopStream',
    stars: 5,
    text: "Our e-commerce platform was struggling with Black Friday traffic spikes. DevOpsForge designed an auto-scaling K8s architecture that handled 10x our normal load without breaking a sweat. Incredible work.",
  },
  {
    name: 'James O\'Brien',
    role: 'Head of Engineering, FinEdge',
    avatar: 'JO',
    color: '#a78bfa',
    company: 'FinEdge',
    stars: 5,
    text: "Security was our #1 concern as a FinTech. Their CloudTrail setup, IAM hardening, and WAF configuration passed our SOC2 audit first try. The team is deeply knowledgeable and highly professional.",
  },
  {
    name: 'Sofia Rodriguez',
    role: 'VP Engineering, LaunchPad',
    avatar: 'SR',
    color: '#fbbf24',
    company: 'LaunchPad',
    stars: 5,
    text: "We saved 40% on our AWS bill in the first month. The cost optimization report was eye-opening — they found Reserved Instance savings we never considered and right-sized everything.",
  },
  {
    name: 'Ahmed Al-Rashid',
    role: 'CEO, CloudFirst',
    avatar: 'AA',
    color: '#f87171',
    company: 'CloudFirst',
    stars: 5,
    text: "The Docker + Kubernetes migration was complex, but DevOpsForge handled it flawlessly. Zero downtime, comprehensive documentation, and the team was always reachable. 10/10 would recommend.",
  },
  {
    name: 'Emma Thompson',
    role: 'DevOps Lead, Scalr',
    avatar: 'ET',
    color: '#06b6d4',
    company: 'Scalr',
    stars: 5,
    text: "Their CI/CD pipeline setup with GitHub Actions cut our release cycle from weekly to daily. The staging and production parity is perfect, and the monitoring dashboards give us full visibility.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials" aria-label="Testimonials">
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">💬 Testimonials</div>
          <h2 className="section-title">
            Trusted by <span className="gradient-text">Engineering Teams</span>
          </h2>
          <p className="section-subtitle">
            Don't take our word for it — here's what our clients say after working with us.
          </p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className={`glass-card ${styles.card}`} style={{ '--accent': t.color }}>
              <div className={styles.stars} aria-label={`${t.stars} stars`}>
                {'★'.repeat(t.stars)}
              </div>
              <p className={styles.text}>"{t.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${t.color}40, ${t.color}20)`, borderColor: `${t.color}50`, color: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
