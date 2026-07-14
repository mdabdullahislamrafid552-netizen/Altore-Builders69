import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import ValueBar from './components/sections/ValueBar';
import FeaturedWork from './components/sections/FeaturedWork';
import Services from './components/sections/Services';
import Promotion from './components/sections/Promotion';
import About from './components/sections/About';
import Process from './components/sections/Process';
import DesignDetails from './components/sections/DesignDetails';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body text-soft-white bg-luxury-black selection:bg-signature-gold/30">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ValueBar />
        <FeaturedWork />
        <Services />
        <Promotion />
        <About />
        <Process />
        <DesignDetails />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
