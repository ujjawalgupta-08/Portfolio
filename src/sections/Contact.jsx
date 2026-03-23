import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => {
   const [formData, setFormData] = useState({
      name: '',
      email: '',
      project: ''
   });

   const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
   };

   const handleSubmit = (e) => {
      e.preventDefault();
      // Use mailto as a fallback to open exactly what user requested without backend
      const subject = `Portfolio Contact from ${formData.name}`;
      const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AProject Details:%0D%0A${formData.project}`;
      window.location.href = `mailto:ujjawalg333@gmail.com?subject=${subject}&body=${body}`;
   };

   return (
      <section id="contact" className="section-container contact-section">
         <div className="section-title-wrap">
            <span className="marker-label pink">Contact here</span>
            <h2 className="section-title">Let's Talk</h2>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="arrow-icon">
               <path d="M5 5Q20 35 35 35M30 25L35 35L25 35" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
         </div>

         <div className="contact-grid">
            <div className="contact-info">
               <p className="handwritten mb-4">I have a very unique solution for your problem! just say me <strong style={{ fontSize: '2rem' }}>Hi.</strong></p>

               <div className="info-items">
                  <div className="info-item">
                     <Mail className="info-icon" />
                     <span>ujjawalg333@gmail.com</span>
                  </div>
                  <div className="info-item">
                     <Phone className="info-icon" />
                     <span>+91 8887757818</span>
                  </div>
                  <div className="info-item">
                     <MapPin className="info-icon" />
                     <span>India</span>
                  </div>
               </div>
            </div>

            <div className="contact-form-container">
               <form className="neo-box contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                     <label>
                        <span className="marker-label pink label-tag">Name</span>
                     </label>
                     <input
                        type="text"
                        name="name"
                        className="neo-input"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                     />
                  </div>

                  <div className="form-group">
                     <label>
                        <span className="marker-label yellow label-tag">Your email</span>
                     </label>
                     <input
                        type="email"
                        name="email"
                        className="neo-input"
                        placeholder="xyz@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                     />
                  </div>

                  <div className="form-group">
                     <label>
                        <span className="marker-label blue label-tag">About Project</span>
                     </label>
                     <textarea
                        name="project"
                        className="neo-textarea"
                        placeholder="I want to discuss you about ......"
                        value={formData.project}
                        onChange={handleChange}
                        required
                     ></textarea>
                  </div>

                  <button type="submit" className="neo-button submit-btn">Send Here</button>
               </form>
            </div>
         </div>
      </section>
   );
};

export default Contact;
