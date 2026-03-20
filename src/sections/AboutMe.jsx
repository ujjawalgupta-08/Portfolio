import { Pencil, Eye, Diamond } from 'lucide-react';
import './AboutMe.css';
import profileImg from '../assets/ujjawal.png';

const AboutMe = () => {
  return (
    <section id="about" className="section-container about-section">
      <div className="hero-content">
        <div className="profile-container">
          <div className="profile-img-placeholder">
            <img src={profileImg} alt="Ujjawal Gupta" className="avatar-blob" style={{ objectFit: 'cover' }} />
          </div>
          <div className="handwriting-annotation">
            <svg width="40" height="20" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="scribble-arrow">
              <path d="M5 15Q20 5 40 15T55 15M45 5L55 15L45 25" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="marker-label pink handwriting-text">Ujjawal Gupta</span>
          </div>
        </div>

        <h1 className="main-title">
          I <span className="text-highlight">develop</span> top<br />notch websites
        </h1>

        <div className="hero-description">
          <p className="handwritten">I transform data into insights and ideas into visual stories.</p>
          <a href="#contact" className="neo-button">Contact me</a>
        </div>
      </div>

      <div className="what-i-do">
        <div className="annotation-container">
          <span className="marker-label pink">What I do?</span>
          <svg width="40" height="60" viewBox="0 0 40 60" fill="none" className="curly-arrow">
            <path d="M15 5C15 5 10 20 25 30C40 40 10 45 15 55M10 50L15 55L25 50" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="sticky-notes-container">

          <div className="neo-box sticky-note yellow left-tilt">
            <div className="note-header">
              <span className="marker-label blue small-tag">Jupyter Notebook</span>
            </div>
            <div className="note-icon"><Pencil size={32} /></div>
            <h3>Data<br />Analyst</h3>
          </div>

          <div className="neo-box sticky-note blue center-tilt">
            <div className="note-header">
              <span className="marker-label pink small-tag">GitHub</span>
            </div>
            <div className="note-icon"><Eye size={32} /></div>
            <h3>Software<br />Developer</h3>
          </div>

          <div className="neo-box sticky-note pink right-tilt">
            <div className="note-header">
              <span className="marker-label yellow small-tag">Webflow</span>
            </div>
            <div className="note-icon"><Diamond size={32} /></div>
            <h3>No-code<br />Development</h3>
          </div>

        </div>
      </div>

      <div className="quick-facts">
        <div className="neo-box fact-box">
          <h3 className="fact-title">Location</h3>
          <p>India</p>
        </div>
        <div className="neo-box fact-box">
          <h3 className="fact-title">Education</h3>
          <p>Undergraduate</p>
        </div>
        <div className="neo-box fact-box">
          <h3 className="fact-title">Hobbies</h3>
          <p>Coding, Workout, Reading</p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
