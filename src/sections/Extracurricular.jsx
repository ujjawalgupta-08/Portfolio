import { Star } from 'lucide-react';
import './Extracurricular.css';

const Extracurricular = () => {
  const activities = [
    {
      title: "LeetCode",
      role: "Check Here",
      link: "https://leetcode.com/u/dJpKhoaMz1/",
      description: "Actively solving data structures and algorithms problems, focusing on optimization, time complexity, and real interview patterns. Built strong analytical and debugging skills through consistent practice.",
      color: "yellow"
    },
    {
      title: "HackerRank",
      role: "Check Here",
      link: "https://www.hackerrank.com/profile/bharatscope1",
      description: "Built strong programming fundamentals through structured challenges and earned certifications across problem-solving and core computer science domains.",
      color: "pink"
    },
    {
      title: "Geeks For Geeks",
      role: "Check Here",
      link: "https://www.geeksforgeeks.org/profile/bharatsf18j",
      description: "Strengthened DSA fundamentals by practicing curated problems and studying in-depth explanations, improving logical thinking and implementation skills.",
      color: "blue"
    }
  ];

  return (
    <section id="extracurricular" className="section-container extracurricular-section">
      <div className="section-title-wrap">
        <span className="marker-label pink">Practice Proof</span>
        <h2 className="section-title">Practice Platform Data</h2>
      </div>

      <div className="extracurricular-grid">
        {activities.map((item, index) => (
          <div key={index} className={`neo-box activity-box ${item.color}`}>
            <div className="activity-icon-wrap">
              <Star size={24} />
            </div>
            <h3 className="activity-title">{item.title}</h3>
            <div className="activity-meta">
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="neo-button small">{item.role}</a>
              <span className="activity-year">{item.year}</span>
            </div>
            <p className="activity-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Extracurricular;
