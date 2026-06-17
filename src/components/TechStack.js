'use client';
import styles from './TechStack.module.css';

const TECHS = [
  { name: 'AWS', color: '#FF9900', abbr: 'AWS' },
  { name: 'Docker', color: '#0DB7ED', abbr: '🐳' },
  { name: 'Kubernetes', color: '#326CE5', abbr: '☸' },
  { name: 'Terraform', color: '#7B42BC', abbr: 'TF' },
  { name: 'GitLab CI', color: '#FC6D26', abbr: 'GL' },
  { name: 'GitHub Actions', color: '#2088FF', abbr: 'GH' },
  { name: 'Linux', color: '#FCC624', abbr: '🐧' },
  { name: 'Nginx', color: '#009900', abbr: 'NG' },
  { name: 'Redis', color: '#DC382D', abbr: 'RD' },
  { name: 'MongoDB', color: '#47A248', abbr: 'MDB' },
  { name: 'PostgreSQL', color: '#4169E1', abbr: 'PG' },
  { name: 'Prometheus', color: '#E6522C', abbr: 'PM' },
  { name: 'Grafana', color: '#F46800', abbr: 'GF' },
  { name: 'Cloudflare', color: '#F38020', abbr: 'CF' },
  { name: 'Jenkins', color: '#D33833', abbr: 'JK' },
  { name: 'Ansible', color: '#EE0000', abbr: 'AN' },
];

// Duplicate for seamless loop
const DOUBLED = [...TECHS, ...TECHS];

function TechBadge({ tech }) {
  return (
    <div className={styles.badge} style={{ '--accent': tech.color }}>
      <span className={styles.abbr} style={{ color: tech.color, borderColor: `${tech.color}40`, background: `${tech.color}15` }}>
        {tech.abbr}
      </span>
      <span className={styles.name}>{tech.name}</span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="section" id="stack" aria-label="Technology stack">
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">🔧 Tech Stack</div>
          <h2 className="section-title">
            Built with <span className="gradient-text">Industry-Leading Tools</span>
          </h2>
          <p className="section-subtitle">
            We work with the best tools in the DevOps and cloud ecosystem to deliver rock-solid infrastructure.
          </p>
        </div>
      </div>

      {/* Marquee track — full width */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={styles.fade} />
        <div className={styles.fadeFar} />
        <div className={styles.track}>
          <div className={styles.row}>
            {DOUBLED.map((t, i) => <TechBadge key={`r1-${i}`} tech={t} />)}
          </div>
          <div className={`${styles.row} ${styles.reverse}`}>
            {DOUBLED.map((t, i) => <TechBadge key={`r2-${i}`} tech={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
