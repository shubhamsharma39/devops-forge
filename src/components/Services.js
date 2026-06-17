'use client';
import { useEffect, useRef } from 'react';
import styles from './Services.module.css';

const SERVICES = [
  { icon: '☁', title: 'AWS Infrastructure Setup', desc: 'End-to-end AWS provisioning — VPC, EC2, RDS, S3, IAM, Route53, and CloudFront configured for production.', color: '#FF9900' },
  { icon: '🚀', title: 'Cloud Migration', desc: 'Seamlessly migrate on-premise or legacy workloads to AWS with zero-downtime strategies and rollback plans.', color: '#60a5fa' },
  { icon: '🐳', title: 'Docker & Containerization', desc: 'Containerize applications with optimized multi-stage Dockerfiles, private registries, and container security scanning.', color: '#0DB7ED' },
  { icon: '☸', title: 'Kubernetes Deployment', desc: 'Production-grade K8s clusters with autoscaling, Helm charts, RBAC, network policies, and GitOps workflows.', color: '#326CE5' },
  { icon: '⚙', title: 'CI/CD Pipeline Automation', desc: 'Fully automated pipelines using GitHub Actions, GitLab CI, or Jenkins with testing, linting, and staged deployments.', color: '#34d399' },
  { icon: '🌐', title: 'Nginx & Reverse Proxy', desc: 'Load-balanced Nginx configurations, SSL termination, rate limiting, and high-performance caching strategies.', color: '#6ee7b7' },
  { icon: '🔒', title: 'SSL & Domain Management', desc: "Let's Encrypt automation, wildcard certificates, DNS management, and HTTPS enforcement across all services.", color: '#a78bfa' },
  { icon: '🛡', title: 'Cloud Security Hardening', desc: 'IAM least-privilege, Security Groups, WAF, GuardDuty, CloudTrail audit logging, and compliance frameworks.', color: '#f87171' },
  { icon: '📊', title: 'Infrastructure Monitoring', desc: 'Prometheus, Grafana, CloudWatch dashboards, alerting pipelines, and SLO/SLA tracking for full observability.', color: '#fbbf24' },
  { icon: '🗄', title: 'Database Deployment & Optimization', desc: 'PostgreSQL, MongoDB, Redis — high-availability setups, query optimization, connection pooling, and read replicas.', color: '#c084fc' },
  { icon: '💾', title: 'Backup & Disaster Recovery', desc: 'Automated backups, cross-region replication, RTO/RPO planning, and tested recovery runbooks.', color: '#34d399' },
  { icon: '💰', title: 'Cost Optimization', desc: 'AWS cost analysis, Reserved Instances planning, Spot Instance strategies, and rightsizing to cut cloud bills by 40%+.', color: '#60a5fa' },
];

function ServiceCard({ service, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = `${index * 0.07}s`;
          entry.target.classList.add(styles.visible);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <article
      ref={cardRef}
      className={`glass-card ${styles.card}`}
      onMouseMove={handleMouseMove}
      aria-label={service.title}
    >
      <div className={styles.cardSpotlight} aria-hidden="true" />
      <div className={styles.cardIcon} style={{ color: service.color, borderColor: `${service.color}30`, background: `${service.color}12` }}>
        <span aria-hidden="true">{service.icon}</span>
      </div>
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.cardDesc}>{service.desc}</p>
      <div className={styles.cardArrow} style={{ color: service.color }}>→</div>
    </article>
  );
}

export default function Services() {
  return (
    <section className="section" id="services" aria-label="Services">
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">⚡ What We Do</div>
          <h2 className="section-title">
            End-to-End <span className="gradient-text">Cloud Services</span>
          </h2>
          <p className="section-subtitle">
            From initial infrastructure setup to ongoing managed services — we handle every layer of your cloud stack.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
