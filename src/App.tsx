import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Territory from './sections/Territory';
import Valuation from './sections/Valuation';
import Testimonials from './sections/Testimonials';
import News from './sections/News';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Territory />
        <Valuation />
        <Testimonials />
        <News />
      </main>
      <Footer />
    </div>
  );
}

export default App;
