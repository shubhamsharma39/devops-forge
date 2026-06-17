'use client';
import styles from './Process.module.css';

const STEPS = [
  { num: '01', icon: '🔍', title: 'Discovery', color: '#60a5fa', desc: 'We deeply understand your business goals, current pain points, team structure, and technical requirements.' },
  { num: '02', icon: '📋', title: 'Infrastructure Assessment', color: '#34d399', desc: 'Audit of your existing setup — security posture, bottlenecks, costs, and architecture gaps.' },
  { num: '03', icon: '🏗', title: 'Architecture Design', color: '#a78bfa', desc: 'We design a scalable, secure, cost-optimized cloud architecture tailored to your needs.' },
  { num: '04', icon: '⚙', title: 'Implementation', color: '#fbbf24', desc: 'Infrastructure-as-code deployment, CI/CD setup, containerization, and full environment configuration.' },
  { num: '05', icon: '🛡', title: 'Security Review', color: '#f87171', desc: 'Comprehensive security audit, penetration testing prep, and hardening before going live.' },
  { num: '06', icon: '📊', title: 'Monitoring & Support', color: '#06b6d4', desc: 'Observability dashboards, alerting, runbooks, and ongoing managed support.' },
];

export default function Process() {
  return (
    <section className="section" id="process" aria-label="Our process"
      style={{ background: 'radial-gradient(ellipse at 70% 0%, rgba(6,182,212,0.06) 0%, transparent 50%)' }}>
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">🗺 Our Process</div>
          <h2 className="section-title">
            From <span className="gradient-text">Idea to Production</span>
          </h2>
          <p className="section-subtitle">
            A battle-tested 6-step process that ensures every project is delivered on-time, on-budget, and built to last.
          </p>
        </div>

        <div className={styles.timeline}>
          {STEPS.map((step, i) => (
            <div key={step.num} className={styles.step} style={{ '--accent': step.color }}>
              {/* Connector line */}
              {i < STEPS.length - 1 && <div className={styles.connector} style={{ background: `linear-gradient(90deg, ${step.color}, ${STEPS[i+1].color})` }} />}

              <div className={styles.stepCircle} style={{ borderColor: `${step.color}50`, boxShadow: `0 0 20px ${step.color}25` }}>
                <span className={styles.stepNum} style={{ color: step.color }}>{step.num}</span>
                <span className={styles.stepIcon}>{step.icon}</span>
              </div>

              <div className={styles.stepCard}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
