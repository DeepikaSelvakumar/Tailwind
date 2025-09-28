import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Plants from "./Components/Plants";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";


const App: React.FC = () => {
  return (
    <div className="bg-green-50 font-sans">
      <Navbar />
      <Hero />
      <Plants />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
