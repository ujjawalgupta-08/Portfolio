import { Award } from 'lucide-react';
import './Training.css';

const Training = () => {
  const trainings = [
    {
      title: "Full Stack (MERN) with Gen AI",
      issuer: "W3grads",
      date: "2025",
      link: "https://drive.google.com/file/d/1L-b39SV6YCHGwEbRB-b1kVKtTHPgq16B/view?usp=sharing",
      description: "Comprehensive training covering modern frontend and backend development with emerging Gen AI topics.",
      color: "blue"
    },
    {
      title: "Legacy Responsive Web Design V8",
      issuer: "FreeCodeCamp",
      date: "2023",
      link: "https://www.freecodecamp.org/certification/fcccfe716aa-24bb-4429-af5f-ad0a56710010/responsive-web-design",
      description: "Learned the basics of web designing including mostly frontend technologies.",
      color: "yellow"
    }
  ];

  return (
    <section id="training" className="section-container training-section">
      <div className="section-title-wrap">
        <span className="marker-label blue">Upping Skills</span>
        <h2 className="section-title">Training</h2>
      </div>

      <div className="training-list">
        {trainings.map((item, index) => (
          <div key={index} className={`neo-box training-item ${item.color}`}>
            <div className="training-icon-wrap">
              <Award size={28} />
            </div>
            <div className="training-content">
              <h3 className="training-title">{item.title}</h3>
              <div className="training-meta">
                <span className="training-issuer">{item.issuer}</span>
                <span className="training-date marker-label white">{item.date}</span>
              </div>
              <p className="training-desc">{item.description}</p>
              <div style={{ marginTop: '1.5rem', display: 'flex' }}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="neo-button small">Check Here</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Training;
