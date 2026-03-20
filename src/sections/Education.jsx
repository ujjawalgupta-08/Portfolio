import './Education.css';

const Education = () => {
  const educationData = [
    {
      level: 'Bachelor of Technology(CSE)',
      institution: 'Lovely Professional University',
      year: '2023 - 2027',
      scoreType: 'CGPA',
      score: '8.46',
      color: 'yellow',
      number: '1'
    },
    {
      level: 'Intermediate (12th)',
      institution: 'Maharishi Vidya Mandir',
      year: '2021 - 2022',
      scoreType: 'Percentage',
      score: '72.5%',
      color: 'blue',
      number: '2'
    },
    {
      level: 'Matriculation (10th)',
      institution: 'Maharishi Vidya Mandir',
      year: '2019 - 2020',
      scoreType: 'Percentage',
      score: '92.2%',
      color: 'pink',
      number: '3'
    }
  ];

  return (
    <section id="education" className="section-container education-section">
      <div className="section-title-wrap">
        <span className="marker-label pink">My Journey</span>
        <h2 className="section-title">Education</h2>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        <div className="timeline-items">
          {educationData.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className={`timeline-number neo-box ${item.color}`}>
                {item.number}
              </div>
              <div className="timeline-content">
                <h3 className="education-level">{item.level}</h3>
                <p className="education-institution">{item.institution}</p>
                <div className="education-meta">
                  <span className="education-year">{item.year}</span>
                  <span className="education-score marker-label green">
                    {item.scoreType}: {item.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
