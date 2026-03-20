import Header from './components/Header';
import Footer from './components/Footer';
import AboutMe from './sections/AboutMe';
import Resume from './sections/Resume';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Extracurricular from './sections/Extracurricular';
import Training from './sections/Training';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';

function App() {
  return (
    <>
      <Header />
      <main>
        <AboutMe />
        <Resume />
        <Education />
        <Skills />
        <Projects />
        <Extracurricular />
        <Training />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
