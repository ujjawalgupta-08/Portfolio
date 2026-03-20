import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'Deep Packet Inspection System',
      description: 'Deep Packet Inspection (DPI) is a technology used to examine the contents of network packets as they pass through a checkpoint. DPI looks inside the packet payload and allows the permitted resources only.',
      tech: ['C++', 'Python', 'CMake'],
      liveLink: 'https://github.com/ujjawalgupta-08/Deep_Packet_Inspection_System_',
      githubLink: 'https://github.com/ujjawalgupta-08/Deep_Packet_Inspection_System_',
      color: 'pink'
    },
    {
      title: 'Fitlife',
      description: 'A full-stack workout and nutrition recommendation and management solution with AI integration and user dashboard.',
      tech: ['React', 'Node.js', 'MongoDB'],
      liveLink: 'https://fitlife-frontend.vercel.app/',
      githubLink: 'https://github.com/PiyushRw/Fitlife',
      color: 'blue'
    },
    {
      title: 'Insta_Audience_Analyzer',
      description: 'Classify bios/comments into personas (Student, Tech, Religious, Fitness, Job-seeker, Creator, Business, Other) and generate an aggregate report.',
      tech: ['Python', 'Javascript', 'HTML & CSS'],
      liveLink: 'https://github.com/ujjawalgupta-08/Insta_Audience_Analyzer',
      githubLink: 'https://github.com/ujjawalgupta-08/Insta_Audience_Analyzer',
      color: 'yellow'
    }
  ];

  return (
    <section id="projects" className="section-container projects-section">
      <div className="section-title-wrap">
        <span className="marker-label yellow">Featured Work</span>
        <h2 className="section-title">Projects</h2>
        <p className="handwritten" style={{ marginTop: '1rem' }}>Have developed 10+ projects!</p>
      </div>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="neo-box project-card">
            {/* Placeholder Image Box */}
            <div className={`project-image-placeholder ${project.color}`}>
              <span className="marker-label white project-tag">App Design</span>
            </div>

            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.liveLink} className="neo-button small">
                  <ExternalLink size={16} /> Live
                </a>
                <a href={project.githubLink} className="neo-button secondary small">
                  <Github size={16} /> Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
