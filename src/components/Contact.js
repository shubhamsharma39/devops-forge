'use client';
import { useState } from 'react';
import styles from './Contact.module.css';

const REQUIREMENTS = [
  'AWS Infrastructure Setup',
  'Cloud Migration',
  'Docker & Kubernetes',
  'CI/CD Pipeline',
  'Cloud Security',
  'Cost Optimization',
  'Monitoring Setup',
  'Managed Services',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', requirement: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.requirement) e.requirement = 'Please select a requirement';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "43fe6b2b-ef69-4e80-9ed0-c9a8324309a6",
          name: form.name,
          email: form.email,
          company: form.company,
          requirement: form.requirement,
          message: form.message,
          subject: `New DevOpsForge Contact from ${form.name}`,
          from_name: "DevOpsForge Website",
        }),
      });
      
      const resData = await res.json();
      if (resData.success) {
        setSubmitted(true);
      } else {
        alert("Failed to send message. Please email us directly.");
      }
    } catch (error) {
      alert("An error occurred. Please email us directly.");
    }
    
    setLoading(false);
  };

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(er => ({ ...er, [field]: undefined }));
  };

  return (
    <section className="section" id="contact" aria-label="Contact"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 60%)' }}>
      <div className="section-inner">
        <div className="section-header text-center">
          <div className="section-label">📅 Get In Touch</div>
          <h2 className="section-title">
            Book Your <span className="gradient-text">Free Consultation</span>
          </h2>
          <p className="section-subtitle">
            Tell us about your project. We'll get back within 24 hours with a detailed proposal and architecture overview.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left — contact info */}
          <div className={styles.info}>
            {[
              { icon: '⚡', title: 'Fast Response', desc: 'We reply to all inquiries within 24 hours with a tailored response.' },
              { icon: '🆓', title: 'Free Consultation', desc: '30-minute call to understand your needs — no commitment required.' },
              { icon: '📋', title: 'Detailed Proposal', desc: 'Receive a full architecture proposal with timeline and cost estimate.' },
              { icon: '🔒', title: 'NDA Available', desc: 'Happy to sign an NDA before any technical discussions.' },
            ].map((item) => (
              <div key={item.title} className={styles.infoItem}>
                <div className={styles.infoIcon}>{item.icon}</div>
                <div>
                  <h4 className={styles.infoTitle}>{item.title}</h4>
                  <p className={styles.infoDesc}>{item.desc}</p>
                </div>
              </div>
            ))}

            <div className={styles.contactLinks}>
              <a href="mailto:devopsforge99745@gmail.com" className={styles.contactLink}>
                <span>📧</span> devopsforge99745@gmail.com
              </a>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span>📅</span> Schedule a Call
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className={`glass-card ${styles.formCard}`}>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✅</div>
                <h3>Message Sent!</h3>
                <p>Thanks <strong>{form.name}</strong>! We'll reach out to <strong>{form.email}</strong> within 24 hours.</p>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name:'',company:'',email:'',requirement:'',message:'' }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Alex Johnson"
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      value={form.name}
                      onChange={e => handleChange('name', e.target.value)}
                      autoComplete="name"
                    />
                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="contact-company" className={styles.label}>Company</label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="Acme Corp"
                      className={styles.input}
                      value={form.company}
                      onChange={e => handleChange('company', e.target.value)}
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>Work Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="alex@yourcompany.com"
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    autoComplete="email"
                  />
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-req" className={styles.label}>Project Requirement *</label>
                  <select
                    id="contact-req"
                    className={`${styles.input} ${styles.select} ${errors.requirement ? styles.inputError : ''}`}
                    value={form.requirement}
                    onChange={e => handleChange('requirement', e.target.value)}
                  >
                    <option value="">Select a service...</option>
                    {REQUIREMENTS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.requirement && <span className={styles.error}>{errors.requirement}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>Tell us more</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Describe your project, current setup, and what you're trying to achieve..."
                    className={`${styles.input} ${styles.textarea}`}
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                  />
                </div>

                <button type="submit" className={`btn-primary ${styles.submit}`} disabled={loading} id="contact-submit-btn">
                  {loading ? (
                    <><span className={styles.spinner} /> Sending...</>
                  ) : (
                    <><span>🚀</span> Send Message — It's Free</>
                  )}
                </button>

                <p className={styles.privacy}>
                  🔒 Your data is safe with us. We never share your information.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
