import React from "react";

const About: React.FC = () => {
  return (
    <section id="about" className="bg-green-200 py-20 px-8 text-center">
      <h3 className="text-3xl font-bold mb-4">About Us</h3>
      <p className="max-w-2xl mx-auto text-gray-700">
        GreenLeaf is dedicated to bringing lush greenery into your home. We
        source high-quality plants and provide tips to keep them thriving.
      </p>
    </section>
  );
};

export default About;
