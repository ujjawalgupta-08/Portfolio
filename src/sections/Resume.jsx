import { FileDown, GraduationCap, Code, Trophy, Star, Award, Briefcase } from 'lucide-react';
import './Resume.css';

const Resume = () => {

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resumeSections = [
    { name: 'Education', icon: <GraduationCap />, id: 'education', color: 'yellow' },
    { name: 'Skills', icon: <Code />, id: 'skills', color: 'blue' },
    { name: 'Projects', icon: <Briefcase />, id: 'projects', color: 'pink' },
    { name: 'Practice Platform Data', icon: <Star />, id: 'extracurricular', color: 'yellow' },
    { name: 'Training', icon: <Award />, id: 'training', color: 'blue' },
    { name: 'Certificates', icon: <Trophy />, id: 'certificates', color: 'pink' },
  ];

  return (
    <section id="resume" className="section-container resume-section">
      <div className="section-title-wrap">
        <span className="marker-label yellow">Know me</span>
        <h2 className="section-title">My Resume</h2>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="arrow-icon">
          <path d="M5 5Q20 35 35 35M30 25L35 35L25 35" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="resume-grid">
        {resumeSections.map((item, index) => (
          <button
            key={index}
            className={`neo-box resume-card ${item.color}`}
            onClick={() => scrollToSection(item.id)}
          >
            <div className="resume-icon">{item.icon}</div>
            <h3>{item.name}</h3>
          </button>
        ))}
      </div>

      <div className="download-resume-container">
        <div className="neo-box resume-summary-box">
          <p className="handwritten">Grab a copy of my full resume to see all details in one place!</p>
          <a href="https://drive.google.com/file/d/1_WpCCUbR-8VlRQ3HTVWANld9RDAW4c5W/view?usp=sharing" download className="neo-button">
            <FileDown size={20} />
            Click Me !!!
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
