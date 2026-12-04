'use client';

import { useState } from 'react';

const filters = ['All', 'Research', 'Product Design', 'Mobile', 'Web'];

const projects = [
  {
    number: '01',
    title: 'ACSS modernization',
    subtitle: 'A clearer console for customer care at scale.',
    category: 'Product Design',
    tags: ['Enterprise UX', 'Research', 'Design systems'],
    visual: 'acss',
    visualLabel: 'ACSS console concept · replace with approved project imagery',
  },
  {
    number: '02',
    title: 'Verizon Tech Tablet',
    subtitle: 'Bringing 17+ field tools into one technician workflow.',
    category: 'Mobile',
    tags: ['Mobile', 'Field service', 'Workflow design'],
    visual: 'tablet',
    visualLabel: 'Field-service tablet concept · replace with approved project imagery',
  },
  {
    number: '03',
    title: 'Device return experience',
    subtitle: 'Making a high-friction self-service journey easier to complete.',
    category: 'Web',
    tags: ['Research', 'Web', 'Self-service'],
    visual: 'returns',
    visualLabel: 'Return journey concept · replace with approved project imagery',
  },
  {
    number: '04',
    title: 'FWA Home Movers',
    subtitle: 'Connecting digital ordering, installation and retail pickup.',
    category: 'Research',
    tags: ['Omnichannel', 'Journey design', 'Research'],
    visual: 'movers',
    visualLabel: 'Cross-channel journey concept · replace with approved project imagery',
  },
];

const skills = [
  {
    title: 'Product & interaction',
    body: 'End-to-end product design, interaction design, information architecture, wireframing, prototyping and visual QA.',
  },
  {
    title: 'Research & direction',
    body: 'Contextual interviews, agent shadowing, journey mapping, usability validation and data-informed prioritization.',
  },
  {
    title: 'Systems & delivery',
    body: 'Design systems, reusable patterns, accessible experiences, developer handoff and cross-functional partnership.',
  },
  {
    title: 'Tools & emerging practice',
    body: 'Figma, Sketch, Axure RP, Framer, Adobe Creative Cloud, HTML/CSS, Claude and ChatGPT.',
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = projects.filter(
    (project) => activeFilter === 'All' || project.category === activeFilter || project.tags.includes(activeFilter),
  );

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ahmed Bilal home">AB<span>.</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="header-contact" href="mailto:ahmedbilal2050@gmail.com">Let&apos;s talk <span>↗</span></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Senior UX Product Designer <span className="eyebrow-divider">/</span> Chennai, India</p>
          <h1>Making complex<br />products feel <em>clear.</em></h1>
          <p className="hero-intro">I design thoughtful, scalable experiences for the people who rely on essential products every day.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <span>↘</span></a>
            <a className="text-link" href="mailto:ahmedbilal2050@gmail.com">Get in touch <span>↗</span></a>
          </div>
          <div className="hero-meta"><span>20+ years in design</span><span className="meta-rule" /><span>Enterprise · Product · Systems</span></div>
        </div>
        <div className="portrait-wrap" aria-label="Portrait placeholder">
          <div className="portrait-art"><span className="portrait-initials">AB</span><span className="portrait-note">Portrait photo<br />placeholder</span></div>
          <div className="portrait-caption"><span>Ahmed Bilal</span><span>Designer &amp; collaborator</span></div>
          <span className="portrait-stamp">CHENNAI<br />INDIA</span>
        </div>
        <div className="hero-index">INDEPENDENT THINKING. ENTERPRISE IMPACT. <span>01 — 06</span></div>
      </section>

      <section className="metrics-band" aria-label="Career highlights">
        <div className="metrics-inner">
          <div><strong>40K<span>+</span></strong><p>representatives served by the ACSS platform</p></div>
          <div><strong>$56.6<span>M</span></strong><p>program-reported annual AHT savings</p></div>
          <div><strong>93<span>%</span></strong><p>of surveyed reps rated redesign 4 or 5 stars</p></div>
          <p className="metrics-note">Selected impact<br />from enterprise work</p>
        </div>
      </section>

      <section className="section-wrap featured-section" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">Selected work <span className="eyebrow-divider">/</span> 2023—26</p><h2>Designing for the<br /><em>moments that matter.</em></h2></div>
          <p className="section-intro">A selection of complex, human-centered experiences—built for scale and shaped by real-world needs.</p>
        </div>
        <div className="featured-grid">
          <article className="feature-card">
            <div className="feature-art art-acss"><div className="art-topline"><span>ACSS / AGENT WORKSPACE</span><span>CONCEPT EXPLORATION</span></div><div className="console-ui"><aside><i /><i /><i /><i /></aside><div className="console-main"><div className="console-title"><span>Customer overview</span><b>● Active account</b></div><div className="console-cards"><i /><i /><i /></div><div className="console-lines"><i /><i /><i /><i /></div></div><div className="console-assist"><small>ASSIST</small><b>Suggested next step</b><i /><i /></div></div><span className="art-caption">PROJECT VISUAL PLACEHOLDER</span></div>
            <div className="feature-content"><div className="feature-top"><span>01 / ENTERPRISE UX</span><span>2019 — 2022</span></div><h3>ACSS modernization</h3><p>Reimagining a mission-critical customer-care console—simplifying agent workflows across a platform used by 40,000+ representatives.</p><div className="feature-bottom"><span>Research · Systems thinking · Product design</span><a href="#acss-case">Explore case study <span>↗</span></a></div></div>
          </article>
          <article className="feature-card feature-card-offset">
            <div className="feature-art art-tablet"><div className="art-topline"><span>TECH TABLET / FIELD SERVICE</span><span>PRODUCT DESIGN</span></div><div className="tablet-device"><div className="tablet-bar"><span>VERIZON FIELD TOOLS</span><span>●●●</span></div><div className="tablet-welcome">Good morning, Alex.<small>Today&apos;s installation</small></div><div className="tablet-progress"><span>01</span><i /><span>02</span><i /><span>03</span></div><div className="tablet-task"><b>Equipment check</b><small>Confirm router and ONT connection</small><span className="task-check">✓</span></div><div className="tablet-nav"><span>Overview</span><span>Customer</span><span>Install</span><span>Support</span></div></div><span className="art-caption">PROJECT VISUAL PLACEHOLDER</span></div>
            <div className="feature-content"><div className="feature-top"><span>02 / FIELD-SERVICE UX</span><span>VERIZON</span></div><h3>Verizon Tech Tablet</h3><p>Bringing 17+ legacy tools together in one tablet experience, helping technicians move through installation and troubleshooting with less friction.</p><div className="feature-bottom"><span>Mobile · Workflow design · Field research</span><a href="#gallery">Explore project <span>↗</span></a></div></div>
          </article>
        </div>
        <div className="contact-strip"><span>Have a complex product challenge?</span><a href="mailto:ahmedbilal2050@gmail.com">Let&apos;s make it clearer <span>↗</span></a></div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-wrap">
          <div className="gallery-heading"><div><p className="eyebrow">More work <span className="eyebrow-divider">/</span> A broader view</p><h2>Projects &amp; <em>perspectives.</em></h2></div><p>Different contexts. A consistent focus on clarity, usefulness and outcomes.</p></div>
          <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter-button active' : 'filter-button'} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}</div>
          <div className="project-grid">{visibleProjects.map((project) => <article className="project-card" key={project.number}><div className={`project-visual visual-${project.visual}`}><span className="project-number">{project.number} / 04</span><div className="mini-art" aria-hidden="true"><i /><i /><i /><i /></div><span className="visual-label">{project.visualLabel}</span></div><div className="project-info"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.subtitle}</p></div><a href={project.number === '01' ? '#acss-case' : '#contact'} aria-label={`Learn more about ${project.title}`}>↗</a></div><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="approach-texture" />
        <div className="section-wrap approach-inner"><div className="approach-heading"><p className="eyebrow">How I work <span className="eyebrow-divider">/</span> Skills &amp; methods</p><h2>Thoughtful by design.<br /><em>Practical by nature.</em></h2><p>Good product design connects what people need with what teams can build—and makes that connection work at scale.</p></div><div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill.title}><span className="skill-index">0{index + 1}</span><h3>{skill.title}</h3><p>{skill.body}</p></article>)}</div><div className="approach-foot"><span>Curious enough to ask why.</span><span>Experienced enough to ship what works. <b>↗</b></span></div></div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="about-portrait"><div className="about-monogram">AB<span>.</span></div><span className="about-image-note">Replace with your portrait photo</span></div>
        <div className="about-copy"><p className="eyebrow">A little about me <span className="eyebrow-divider">/</span> Ahmed Bilal</p><h2>Experience, empathy<br />and a <em>systems mindset.</em></h2><p className="about-lead">I&apos;m a senior UX product designer with 20+ years shaping digital experiences—from enterprise platforms and field-service tools to customer-facing journeys.</p><p>For nearly 16 years at Verizon, I&apos;ve worked with product, engineering and research partners to make complex workflows easier to understand and use. I bring a hands-on approach, a curiosity about how people really work, and a belief that the best design creates shared clarity across teams.</p><div className="strengths"><span>Enterprise UX</span><span>Human-centered design</span><span>Design systems</span><span>Mentoring</span></div><a className="text-link" href="https://www.linkedin.com/in/ahmedbilal2050" target="_blank" rel="noreferrer">More on LinkedIn <span>↗</span></a></div>
      </section>

      <section className="case-note" id="acss-case"><div className="section-wrap case-note-inner"><span className="eyebrow">Case study note</span><div><h2>ACSS modernization</h2><p>Program-level figures shown here were reported for 2019–2022 and reflect the broader modernization program. Ahmed contributed to design work within that program. Prototype screens and named project artifacts are illustrative concepts—not shipped Verizon interfaces. Replace with approved, shareable work samples before publishing.</p></div><a href="mailto:ahmedbilal2050@gmail.com">Request details <span>↗</span></a></div></section>

      <section className="experience-section" id="experience"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">The path so far <span className="eyebrow-divider">/</span> Experience &amp; education</p><h2>Built over time.<br /><em>Always learning.</em></h2></div><p className="section-intro">Two decades of turning complex requirements into useful digital experiences.</p></div><div className="resume-grid"><div className="resume-column"><h3 className="column-label">Experience</h3><article className="timeline-item"><span className="timeline-date">OCT 2010 — JUL 2026</span><div><h4>Senior UX Designer</h4><p className="timeline-company">Verizon India <span>· Chennai</span></p><p>Enterprise customer care, field-service, digital commerce and omnichannel product experiences. Mentored 10+ designers and partnered across product, design systems and engineering.</p></div></article><article className="timeline-item"><span className="timeline-date">NOV 2005 — AUG 2010</span><div><h4>Assistant Project Manager / UI/UX Designer</h4><p className="timeline-company">Keane India (now NTT DATA) <span>· Chennai</span></p><p>Designed enterprise and financial-services experiences for global clients including Wells Fargo, Merrill Lynch, Bank of America, Honeywell and Orange UK.</p></div></article></div><div className="resume-column"><h3 className="column-label">Education &amp; development</h3><article className="timeline-item"><span className="timeline-date">2001</span><div><h4>Master of Computer Applications</h4><p className="timeline-company">University of Madras</p></div></article><article className="timeline-item"><span className="timeline-date">1997</span><div><h4>Bachelor of Business Management</h4><p className="timeline-company">Bharathiar University</p></div></article><article className="timeline-item"><span className="timeline-date">2026</span><div><h4>Google AI Professional</h4><p className="timeline-company">Google / Coursera · 5 courses</p></div></article><article className="timeline-item"><span className="timeline-date">2013</span><div><h4>Human Factors International</h4><p className="timeline-company">User-centered analysis and application design</p></div></article></div></div></div></section>

      <footer className="footer" id="contact"><div className="section-wrap"><p className="eyebrow">Open to meaningful challenges</p><h2>Let&apos;s make something<br /><em>work better.</em></h2><div className="footer-bottom"><a className="footer-email" href="mailto:ahmedbilal2050@gmail.com">ahmedbilal2050@gmail.com <span>↗</span></a><div className="footer-links"><a href="https://www.linkedin.com/in/ahmedbilal2050" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="tel:+919840107680">+91 98401 07680</a><span>Chennai, India</span></div><span className="copyright">© 2026 Ahmed Bilal</span></div></div></footer>
    </main>
  );
}
