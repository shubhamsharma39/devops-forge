'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

const ARCH_NODES = [
  { id: 'aws',       label: 'AWS Cloud',    x: 50,  y: 15,  color: '#FF9900', icon: '☁' },
  { id: 'ec2',       label: 'EC2',          x: 20,  y: 38,  color: '#60a5fa', icon: '⚡' },
  { id: 'lb',        label: 'Load Balancer',x: 50,  y: 38,  color: '#34d399', icon: '⚖' },
  { id: 'docker',    label: 'Docker',       x: 80,  y: 38,  color: '#0DB7ED', icon: '🐳' },
  { id: 'k8s',       label: 'Kubernetes',   x: 20,  y: 62,  color: '#326CE5', icon: '☸' },
  { id: 'db',        label: 'Database',     x: 50,  y: 62,  color: '#a855f7', icon: '🗄' },
  { id: 'redis',     label: 'Redis',        x: 80,  y: 62,  color: '#DC382D', icon: '⚡' },
  { id: 'monitor',   label: 'Monitoring',   x: 50,  y: 85,  color: '#f59e0b', icon: '📊' },
];

const EDGES = [
  ['aws','ec2'],['aws','lb'],['aws','docker'],
  ['lb','k8s'],['lb','db'],
  ['ec2','k8s'],
  ['docker','redis'],['docker','db'],
  ['k8s','monitor'],['db','monitor'],['redis','monitor'],
];

export default function Hero() {
  const svgRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Secure. Automate. Scale.';

  useEffect(() => {
    setMounted(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Node positions as pixels in 400x320 viewBox
  const getPos = (node) => ({
    cx: (node.x / 100) * 400,
    cy: (node.y / 100) * 320,
  });

  const handleConsultation = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  const handleServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="home" aria-label="Hero">
      <div className={styles.heroInner}>
        {/* Left content */}
        <div className={styles.content}>
          <div className={`section-label ${styles.fadeUp}`} style={{ animationDelay: '0.1s' }}>
            <span>🚀</span> Cloud Infrastructure Experts
          </div>

          <h1 className={`${styles.headline} ${styles.fadeUp}`} style={{ animationDelay: '0.2s' }}>
            <span className="gradient-text">
              {mounted ? typedText : fullText}
              <span className={styles.cursor}>|</span>
            </span>
          </h1>

          <p className={`${styles.sub} ${styles.fadeUp}`} style={{ animationDelay: '0.35s' }}>
            We help startups and businesses build <strong>reliable cloud infrastructure</strong> using AWS, DevOps automation, CI/CD pipelines, Docker, Kubernetes, monitoring, and security best practices.
          </p>

          <div className={`${styles.badges} ${styles.fadeUp}`} style={{ animationDelay: '0.45s' }}>
            <span className="badge badge-blue">AWS Partner</span>
            <span className="badge badge-green">99.99% Uptime</span>
            <span className="badge badge-purple">SOC2 Compliant</span>
          </div>

          <div className={`${styles.ctas} ${styles.fadeUp}`} style={{ animationDelay: '0.55s' }}>
            <button id="hero-consultation-btn" className="btn-primary" onClick={handleConsultation}>
              <span>📅</span> Book Free Consultation
            </button>
            <button id="hero-services-btn" className="btn-secondary" onClick={handleServices}>
              View Services <span>→</span>
            </button>
          </div>

          <div className={`${styles.metrics} ${styles.fadeUp}`} style={{ animationDelay: '0.65s' }}>
            {[
              { val: '10+', label: 'Projects Delivered' },
              { val: '10+', label: 'Happy Clients' },
              { val: '1+ yrs', label: 'Cloud Experience' },
            ].map((m) => (
              <div key={m.label} className={styles.metric}>
                <span className={styles.metricVal}>{m.val}</span>
                <span className={styles.metricLabel}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Architecture SVG */}
        <div className={`${styles.visual} ${styles.fadeUp}`} style={{ animationDelay: '0.4s' }}>
          <div className={styles.archCard}>
            <div className={styles.archHeader}>
              <div className={styles.archDots}>
                <span style={{ background: '#ff5f57' }} />
                <span style={{ background: '#febc2e' }} />
                <span style={{ background: '#28c840' }} />
              </div>
              <span className={`${styles.archTitle} mono`}>cloud-architecture.yml</span>
              <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>● LIVE</span>
            </div>

            <svg
              ref={svgRef}
              viewBox="0 0 400 320"
              className={styles.archSvg}
              aria-label="Cloud infrastructure architecture diagram"
            >
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="rgba(99,179,237,0.5)" />
                </marker>
              </defs>

              {/* Edges */}
              {EDGES.map(([a, b]) => {
                const na = ARCH_NODES.find(n => n.id === a);
                const nb = ARCH_NODES.find(n => n.id === b);
                const pa = getPos(na), pb = getPos(nb);
                const isActive = activeNode === a || activeNode === b;
                return (
                  <line
                    key={`${a}-${b}`}
                    x1={pa.cx} y1={pa.cy} x2={pb.cx} y2={pb.cy}
                    stroke={isActive ? 'rgba(99,179,237,0.7)' : 'rgba(99,179,237,0.18)'}
                    strokeWidth={isActive ? 1.5 : 1}
                    strokeDasharray="4 4"
                    className={styles.edge}
                  />
                );
              })}

              {/* Nodes */}
              {ARCH_NODES.map((node) => {
                const { cx, cy } = getPos(node);
                const isActive = activeNode === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${cx},${cy})`}
                    className={styles.archNode}
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    aria-label={node.label}
                  >
                    <circle
                      r={isActive ? 22 : 18}
                      fill={`${node.color}18`}
                      stroke={node.color}
                      strokeWidth={isActive ? 2 : 1.5}
                      filter={isActive ? 'url(#glow)' : undefined}
                      style={{ transition: 'all 0.3s' }}
                    />
                    <text textAnchor="middle" dominantBaseline="central" fontSize="12" aria-hidden="true">
                      {node.icon}
                    </text>
                    <text
                      y={26}
                      textAnchor="middle"
                      fontSize="8"
                      fill={isActive ? node.color : 'rgba(148,163,184,0.8)'}
                      fontFamily="Inter, sans-serif"
                      fontWeight="500"
                      style={{ transition: 'fill 0.3s' }}
                    >
                      {node.label}
                    </text>
                    {isActive && (
                      <circle r={28} fill="none" stroke={node.color} strokeWidth={1} opacity={0.4}>
                        <animate attributeName="r" values="22;32" dur="1s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.5;0" dur="1s" repeatCount="indefinite" />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {activeNode && (
              <div className={styles.nodeTooltip}>
                <strong>{ARCH_NODES.find(n => n.id === activeNode)?.label}</strong> — Active
              </div>
            )}
          </div>

          {/* Floating status pills */}
          <div className={styles.pill1}>
            <span className={styles.pillDot} /> CI/CD Pipeline Running
          </div>
          <div className={styles.pill2}>
            <span className={styles.pillDot} style={{ background: '#34d399' }} /> 99.99% Uptime
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
