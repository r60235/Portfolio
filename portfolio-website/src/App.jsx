import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <TechStack />
      <Projects />
      <Contact />
      <ScrollToTop />
    </div>
  );
}

export default App;
