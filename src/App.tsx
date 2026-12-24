import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServiceLines from './components/ServiceLines';
import Seo from './components/Seo';

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Seo path="/" />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        {/* The offer, who vouches for it, the work, then how we work */}
        <Testimonials />
        <Services />
        <Portfolio />
        <Process />
        <About />
        <ServiceLines />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
