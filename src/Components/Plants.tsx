import React from "react";

interface Plant {
  title: string;
  description: string;
  image: string;
}

const plantData: Plant[] = [
  {
    title: "Fiddle Leaf Fig",
    description: "A popular indoor plant with large, violin-shaped leaves.",
    image:
      "https://images.unsplash.com/photo-1545239705-1564e58b9e4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmlkZGxlJTIwbGVhZiUyMGZpZ3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Snake Plant",
    description: "Easy-to-care-for plant perfect for bedrooms and offices.",
    image:
      "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80",
  },
  {
    title: "Monstera Deliciosa",
    description: "Also called the Swiss Cheese Plant, a tropical favorite.",
    image:
      "https://images.unsplash.com/photo-1626929252164-27c26d107b00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9uc3RlcmElMjBkZWxpY2lvc2F8ZW58MHx8MHx8fDA%3D",
  },
];

const Plants: React.FC = () => {
  return (
    <section id="plants" className="py-20 px-8">
      <h3 className="text-3xl font-bold text-center mb-10">Our Plants</h3>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {plantData.map((plant, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg hover:scale-105 transition"
          >
            <img
              src={plant.image}
              alt={plant.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h4 className="font-bold text-xl mb-2">{plant.title}</h4>
              <p className="text-gray-700 mb-4">{plant.description}</p>
              <button className="bg-green-800 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Plants;
