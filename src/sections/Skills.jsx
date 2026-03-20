import { useState } from 'react';
import './Skills.css';

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['Programming Languages', 'Frontend', 'Backend & APIs', 'Tools', 'Frameworks', 'Systems & Networking', 'All'];

  const allSkills = [
    { name: 'JavaScript', category: 'Programming Languages', color: 'yellow' },
    { name: 'Python', category: 'Programming Languages', color: 'blue' },
    { name: 'C++', category: 'Programming Languages', color: 'pink' },
    { name: 'HTML & CSS', category: 'Frontend', color: 'pink' },
    { name: 'React.js', category: 'Frontend', color: 'blue' },
    { name: 'Chart.js', category: 'Frontend', color: 'yellow' },
    { name: 'Node.js', category: 'Backend & APIs', color: 'yellow' },
    { name: 'Express', category: 'Backend & APIs', color: 'pink' },
    { name: 'MongoDB', category: 'Backend & APIs', color: 'green' },
    { name: 'FastAPI', category: 'Backend & APIs', color: 'yellow' },
    { name: 'RestAPIs', category: 'Backend & APIs', color: 'blue' },
    { name: 'Git & GitHub', category: 'Tools', color: 'blue' },
    { name: 'VS Code', category: 'Tools', color: 'yellow' },
    { name: 'Docker', category: 'Tools', color: 'green' },
    { name: 'TailwindCSS', category: 'Frameworks', color: 'pink' },
    { name: 'Next.js', category: 'Frameworks', color: 'blue' },
    { name: 'TCP/IP', category: 'Systems & Networking', color: 'yellow' },
    { name: 'TLS', category: 'Systems & Networking', color: 'blue' },
    { name: 'UDP', category: 'Systems & Networking', color: 'pink' },
    { name: 'PCAP', category: 'Systems & Networking', color: 'green' },
    { name: 'Five Tuple', category: 'Systems & Networking', color: 'blue' },
    { name: 'C++ Multi Threading', category: 'Systems & Networking', color: 'yellow' },
    { name: 'WireShark', category: 'Systems & Networking', color: 'pink' },
  ];

  const filteredSkills = activeFilter === 'All'
    ? allSkills
    : allSkills.filter(skill => skill.category === activeFilter);

  return (
    <section id="skills" className="section-container skills-section">
      <div className="section-title-wrap">
        <span className="marker-label blue">My Toolkit</span>
        <h2 className="section-title">Skills & Tech</h2>
      </div>

      <div className="skills-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`neo-button filter-btn ${activeFilter === filter ? 'active' : 'secondary'}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filteredSkills.map((skill, index) => (
          <div key={index} className={`neo-box skill-card ${skill.color}`}>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
