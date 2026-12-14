import React from 'react';
import { useState, useEffect, useRef } from "react";
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Mail, Linkedin, Github } from 'lucide-react';
import './styles.css';
import profileimg from '/img/profile.png'
import monumentimg from '/img/monument.png'

const profile = {
  name: 'Suraj Kumar',
  tagline: 'I Learn. I think. I build.',
  availability: 'Open to new opportunities',
  email: 'surajkumar15081947@gmail.com', 
  location: 'Bengaluru, India',
  linkedin: 'https://www.linkedin.com/in/suraj-kumar-97413823a/',
  github: 'https://github.com/Champion108/',
};

const sections = [
  {
    id: 'summary', title: 'Summary', color: 'blue',
    heading: 'A little about me',
    body: 'I\'m a Product Manager at ICICI Bank, building digital banking products and solutions for corporate clients. My work covers product discovery, user research, journey design, API integrations, and product analytics, and stakeholder management.'+
    ' My technical skills include SQL, Python, Excel, Power BI, Adobe Analytics and Adobe Target, and I have a foundation in product design and front-end web development.'
    + 'I\'m looking for opportunities where product thinking, analytical skills and a deep understanding of financial technology can shape products people rely on every day.',
  },
  {
  id: 'experience',
  title: 'Experience',
  color: 'red',
  entries: [
    {
      heading: 'Product Manager · ICICI Bank',
      meta: 'Aug \'25 — Present · Full-time',
      body: 'I currently work at ICICI Bank as a part of Corporate Ecosystem team. My life here revolves around researching on user pain points'+
      ', identifying business oppurtinities, and building products to ease their banking experience in our digital channels. I\'m also responsible for'+
      'tracking and monitoring the performance of various products and features accross the app, to identify the needs & changes for better coversions.'
    },
    {
      heading: 'Summer Intern · Reliance Industries ltd.',
      meta: 'May \'24 — Jul \'24 · Full-time',
      body: 'I had an oppurtinity to work at world\'s largest oil refinery in summer of 2024. My work here primary comprised of data analysis and research about carburisation.'
    },
    {
      heading: 'Internship Trainee · CSIR-National Metallurgical Laboratory',
      meta: 'Dec \'23 — Jan \'24 · Full-time',
      body: 'My first experience as a working professional began as research trainee. I worked on a research project in extractive metallurgy and learned many core concepts.'
    }
    ]
  },
  {
    id: 'skills', title: 'Skills', color: 'yellow',
    heading: 'A versatile toolkit',
    body: 'A mix of product thinking, analytical problem-solving and enough technical context to work closely with engineering teams.',
    tags: ['Product discovery', 'Agile/Scrum', 'User Research','A/B experimentation','Wireframing','BRD/TSD Documentation','Roadmapping', 'SQL', 'Python', 'Power BI', 'Adobe Analytics', 'Framer','JIRA','Figma', 'API integrations', 'REST APIs', 'Git/ Github', 'Excel','Powerpoint', 'Adobe Target', 'Framer', ' Web scrapping', 'Gap Analysis','Stakeholder management']
  },
  {
  id: 'education',
  title: 'Education',
  color: 'green',
  entries: [
    {
      heading: 'Bachelor’s in Technology · IIT (ISM) Dhanbad',
      meta: 'Nov \'21 — May \'25',
      body: 'I completed B.Tech from IIT (ISM) with a specialization in Mineral and Metallurgical Engineering. My electives primarily consisted of CS and Management courses. '+
      'I was awarded Institute Silver Medal for securing second rank across department with a CGPA of 8.9. '+
      '\nI started competitive coding and web development in my early days at college but my interests gradually shifted towards fintechs and management and I decided to pursue it as career option.'
    },
    {
      heading: 'Higher Secondary Education · St. Xavier\'s college Ranchi',
      meta: 'Jul \'18 — Mar \'20',
      body: 'I pursued my HSE in science stream (electives: Computer Science, Mathematics). I got 4th Rank in state in my senior secondary examinations.'
    }
  ]
},
  {
    id: 'projects', title: 'Projects', color: 'blue',
    heading: 'A few things I’ve worked on',
    body: 'A selection of product, data and development explorations. Each is an opportunity to learn something new.',
    projects: [
      ['Indian Banking Sector Risk and Resilience Analysis', 'Collected and analysed OLHCV data for bank stocks to study the risk-adjusted returns individually and categorically (PSUs v/s Private). Compared the stock resilience and recovery during 2008 and 2020 market crash.','https://github.com/Champion108/Indian-Banking-Sector-Risk-and-Resilience-Analysis'],
      ['UPI journey Analysis', 'Analysed the user journeys for UPI module through adobe analytics to identify key drop-off points. Performed root cause analysis and implemented corrective actions to improve visibility and conversion.','#'],
      ['Japan Tourism Website', 'An interactive tourism website inspired by "Incredible India website" designed to showcase destinations and experiences across Japan through beautiful pictures and highlights.','https://github.com/Champion108/tourJapan'],
      ['Kanban board', 'Created a classic Kanbad board to dynamically fetch the to-do tasks for users, which can be grouped by priority, users, and status, sorted as per priority or title','https://github.com/Champion108/front-end'],
    ]
  },
  {
    id: 'contact', title: 'Contact', color: 'green',
    heading: 'Great things begins with a conversation.',
    body: 'Have a product challenge, an interesting opportunity or idea? Let\'s build it together. \n Or just want to say hello? I’d love to hear from you. '
  }
];

function Section({ section }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');

          // Animate only once
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section section-${section.id} reveal`}
      id={section.id}
    >
      <div className="section-label">
        <span className={`accent accent-${section.color}`} />
        <h2>{section.title}</h2>
      </div>

      <div className="section-content">
        {section.entries ? (
          section.entries.map((entry, index) => (
            <div
              className="section-entry"
              key={`${section.id}-${index}`}
              style={index > 0 ? { marginTop: '22px' } : undefined}
            >
              <h3>{entry.heading}</h3>

              {entry.meta && (
                <p className="meta">{entry.meta}</p>
              )}

              {entry.body && (
                <p>{entry.body}</p>
              )}
            </div>
          ))
        ) : (
          <>
            {/* Existing single-content sections */}
            <h3>{section.heading}</h3>

            {section.meta && (
              <p className="meta">{section.meta}</p>
            )}

            <p>{section.body}</p>

            {/* Skills */}
            {section.tags && (
              <div className="tags">
                {section.tags.map(tag => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            

        {section.projects && (
          <div className="project-list">
            {section.projects.map(([name, description, link]) => (
              <article className="project-card" onClick={() => link && window.open(link, '_blank')} key={name}>
                <h4>{name}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        )}

        {section.id === 'contact' && (
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span> · {profile.location}</span>
          </div>
        )}

          </>
        )}

      </div>
    </section>
  );
}

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="dots"><i /><i /><i /><i /></span>
          <span>{profile.name}</span>
        </a>
        <nav className="topnav" aria-label="Social links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={16} /></a>
        </nav>
      </header>
      
 <div className="hero" id="top">
  <div className="hero-layout">

    {/* Left: Introduction */}
    <div className="hero-copy">
      <p className="eyebrow">
        PRODUCT · ANALYTICS · TECHNOLOGY
      </p>

      <h1>
        <span>Suraj</span>
        <span>Kumar</span>
      </h1>

      <p className="tagline">
        I Learn. I think. I build.
      </p>

      <span className="availability">
        <span className="status-dot" />
        {profile.availability}
      </span>
    </div>

    {/* Right: Monument + Portrait */}
    <div className="hero-art">

      <div className="hero-circle" />

      <img
        className="hero-monument"
        src={monumentimg}
        alt="monument"
      />

      <img
        className="hero-portrait"
        src={profileimg}
        alt={profile.name}
      />

    </div>

  </div>
</div>
      <div className="sections">
        {sections.map(section => <Section key={section.id} section={section} />)}
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name+' portfolio'}</span>
        <a href="#top">Back to top <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
