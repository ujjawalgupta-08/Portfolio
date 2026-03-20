import { useRef } from 'react';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import './Certificates.css';

const Certificates = () => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };
  const certificatesData = [
    {
      title: 'Problem Solving (Intermediate)',
      issuer: 'HackerRank',
      date: 'Feb 2026',
      link: "https://www.hackerrank.com/certificates/iframe/1e15eb484fc6",
      color: 'pink'
    },
    {
      title: 'SQL (Advanced)',
      issuer: 'HackerRank',
      date: 'Feb 2026',
      link: "https://www.hackerrank.com/certificates/iframe/ac34367bc5a0",
      color: 'blue'
    },
    {
      title: 'Privacy and Security in Online Social Media',
      issuer: 'NPTEL',
      date: 'Oct 2025',
      link: "https://drive.google.com/file/d/1evuPGCsrPehf-pVEpUqIAEghe_F74mLX/view?usp=sharing",
      color: 'yellow'
    },
  ];

  return (
    <section id="certificates" className="section-container certificates-section">
      <div className="certificates-header-row">
        <div className="section-title-wrap">
          <span className="marker-label pink">My Achievements</span>
          <h2 className="section-title">Certificates</h2>
        </div>
        <div className="certificates-nav">
          <button className="neo-button icon-btn" onClick={() => scroll('left')} aria-label="Scroll left"><ChevronLeft size={24} /></button>
          <button className="neo-button icon-btn" onClick={() => scroll('right')} aria-label="Scroll right"><ChevronRight size={24} /></button>
        </div>
      </div>

      <div className="certificates-carousel" ref={scrollContainerRef}>
        {certificatesData.map((cert, index) => (
          <div key={index} className={`neo-box cert-card ${cert.color}`}>
            <div className="cert-icon">
              <Award size={40} />
            </div>
            <div className="cert-info">
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">Issued by <strong>{cert.issuer}</strong></p>
              <p className="cert-date" style={{ marginBottom: '1.5rem' }}>{cert.date}</p>
              <div style={{ display: 'flex' }}>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="neo-button small">Check Here</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
