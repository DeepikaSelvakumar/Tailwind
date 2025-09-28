import React from "react";

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-green-100 py-20 text-center">
      <h2 className="text-4xl font-bold m-4">Bring Nature Home</h2>
      <p className="text-lg mb-6">
        Discover the best indoor and outdoor plants for your home and garden.
      </p>
      <a
        href="#plants"
        className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
      >
        Shop Now
      </a>
    </section>
  );
};

export default Hero;
