import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const projects = [
  {
    number: '01', name: 'MoodMate', category: 'AI × Emotional Intelligence', color: 'peach',
    description: 'A conversational experience exploring how machine learning and language models can work together to recognise emotional patterns and offer thoughtful, solution-oriented support.',
    stack: ['Python', 'FastAPI', 'React', 'MySQL', 'Gemini API'],
    note: 'A human problem, approached with a hybrid ML + LLM system.',
    link: '#contact', linkLabel: 'Project details coming soon'
  },
  {
    number: '02', name: 'NeuroFuzz.AI', category: 'Machine Learning × Fuzzy Logic', color: 'lilac',
    description: 'A research project exploring autism spectrum disorder prediction using behavioural features, classical classification models and a fuzzy-logic layer.',
    stack: ['Python', 'Random Forest', 'CART', 'ID3', 'Fuzzy Logic'],
    note: 'Research-led work. Model results and methodology will be documented transparently.',
    link: '#contact', linkLabel: 'Research notes coming soon'
  },
  {
    number: '03', name: 'Smart PDF Transformer', category: 'Document Intelligence', color: 'blue',
    description: 'An exploration of smarter document workflows. The full case study will explain the actual features, architecture and decisions behind the build.',
    stack: ['Project stack to be confirmed'],
    note: 'The interesting part is how the document workflow is designed.',
    link: '#contact', linkLabel: 'Case study in progress'
  },
  {
    number: '04', name: 'Clothes & Closet', category: 'Computer Vision × Product', color: 'green',
    description: 'A virtual try-on platform concept at the intersection of fashion, computer vision and interactive product experiences.',
    stack: ['Implementation details to be confirmed'],
    note: 'A product idea that turns a technical capability into an experience.',
    link: '#contact', linkLabel: 'Build notes coming soon'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'YOUR_EMAIL@example.com';
  const closeMenu = () => setMenuOpen(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>MOHIT<span>®</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>Work <sup>04</sup></a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#playground" onClick={closeMenu}>Playground</a>
          <a href="#contact" onClick={closeMenu}>Contact <span className="nav-arrow">↗</span></a>
        </nav>
        <span className="availability"><i /> OPEN TO OPPORTUNITIES</span>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-meta mono"><span>INDEPENDENTLY CURIOUS · ALWAYS BUILDING</span><span>JAIPUR, INDIA · 2026</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="scribble">✳</span> HELLO, INTERNET. I'M MOHIT.</p>
              <h1>I make sense<br />of <em>interesting</em><br />things<span className="period">.</span></h1>
              <p className="hero-sub">Somewhere between machine learning, data and ideas that refuse to stay ideas.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">Explore my work <span>↘</span></a>
                <a className="text-link" href="#about">A little about me <span>↗</span></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Abstract colourful illustration representing ideas and experimentation">
              <div className="art-sticker sticker-one">THINK<br />→ MAKE</div>
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-sun" />
              <div className="art-shape shape-blue" />
              <div className="art-shape shape-orange" />
              <div className="art-shape shape-lilac" />
              <div className="art-star">✳</div>
              <div className="art-caption mono">A WORK IN PROGRESS<br />JUST LIKE THE REST OF US.</div>
            </div>
          </div>
          <div className="hero-bottom"><span className="mono">SCROLL A LITTLE. STAY A WHILE.</span><span className="scroll-mark">↓</span><span className="mono">AI / ML&nbsp;&nbsp; · &nbsp;&nbsp;DATA&nbsp;&nbsp; · &nbsp;&nbsp;EXPERIMENTS</span></div>
        </section>

        <section className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({length: 2}).map((_, i) => <span key={i}>MACHINE LEARNING <b>✳</b> DATA STORIES <b>✳</b> SMALL EXPERIMENTS <b>✳</b> BIG QUESTIONS <b>✳</b> BUILD / BREAK / LEARN <b>✳</b></span>)}</div></section>

        <section className="work section-wrap" id="work">
          <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Things I've <em>made.</em></h2></div><p className="section-intro">A few ideas that made it out of my notes app and into the real world.</p></div>
          <div className="project-grid">
            {projects.map((project) => <article className={`project-card ${project.color}`} key={project.number}>
              <div className="project-top"><span className="mono">/{project.number}</span><span className="project-spark">✳</span></div>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-note">↳ {project.note}</div>
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a className="project-link" href={project.link}>{project.linkLabel} <span>↗</span></a>
            </article>)}
          </div>
          <p className="small-disclaimer mono">A NOTE ON HONESTY: CASE STUDIES ARE BEING DOCUMENTED. DETAILS WILL BE ADDED AS THEY'RE VERIFIED.</p>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-label"><p className="eyebrow">02 / THE PERSON BEHIND THE BUILDS</p><span className="about-doodle">↘</span></div>
          <div className="about-content"><h2>Curiosity first.<br /><em>Everything else</em><br />is a work in progress.</h2><div className="about-columns"><p>I'm interested in how things work — from the logic inside an algorithm to the way people interact with a product. I like connecting ideas, trying things out and learning by building.</p><p>These days, I'm spending time around AI/ML, data engineering and the craft of turning technical ideas into useful experiences. Still learning. Still experimenting. Still asking one more question.</p></div><div className="interest-row"><span className="mono">CURRENT CURIOSITIES</span><div><span>Applied AI</span><span>Data systems</span><span>Product thinking</span><span>Visual explanations</span></div></div></div>
        </section>

        <section className="playground section-wrap" id="playground">
          <div className="playground-head"><div><p className="eyebrow">03 / THE PLAYGROUND</p><h2>Not everything<br />needs a <em>deadline.</em></h2></div><div className="playground-aside">A corner for side quests, rabbit holes and the occasional “what if?”</div></div>
          <div className="playground-grid">
            <div className="play-card play-blue"><span className="mono">01 — VISUALISE</span><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></div><h3>Algorithms, made visible.</h3><p>Small visual explainers for concepts that are easier to understand when you can see them move.</p><span className="coming">ON THE IDEAS LIST ↗</span></div>
            <div className="play-card play-yellow"><span className="mono">02 — EXPERIMENT</span><div className="mini-nodes"><i/><i/><i/><i/><i/></div><h3>Little data experiments.</h3><p>Datasets, patterns, unexpected results and the questions that follow them.</p><span className="coming">ON THE IDEAS LIST ↗</span></div>
            <div className="play-card play-lilac"><span className="mono">03 — COLLECT</span><div className="mini-note">“Stay curious.<br/>Take notes.”</div><h3>Notes from the process.</h3><p>Useful discoveries, lessons from debugging and things worth remembering.</p><span className="coming">ON THE IDEAS LIST ↗</span></div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-top"><p className="eyebrow">04 / YOUR TURN</p><span className="contact-spark">✳</span></div>
          <h2>Have something<br /><em>interesting</em> in mind?</h2>
          <p className="contact-copy">I'm always up for thoughtful conversations, interesting problems and opportunities to build useful things with good people.</p>
          <div className="contact-actions"><button className="button button-light" onClick={copyEmail}>{copied ? 'Email copied ✓' : 'Copy my email ↗'}</button><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a></div>
          <div className="contact-foot"><span className="mono">MADE WITH CURIOSITY, NOT A TEMPLATE.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span className="mono">© MOHIT VERMA · 2026</span></div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
