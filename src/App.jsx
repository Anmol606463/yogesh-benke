import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import NewsSection from './components/NewsSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="news">
          <NewsSection />
        </div>
        <div id="gallery">
          <Gallery />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
