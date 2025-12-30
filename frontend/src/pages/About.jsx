import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const About = () => {
  const [topBooks, setTopBooks] = useState([]);

  useEffect(() => {
    // Fetch best books from backend
    fetch(`${import.meta.env.VITE_API_BASE_URL}/books?limit=3`)
      .then((res) => res.json())
      .then((data) => setTopBooks(data))
      .catch((err) => console.error("Failed to fetch books", err));
  }, []);

  return (
    <div className="bg-[#bfa188] min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* About Us Section */}
      <section className="flex-1 container mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">About Us</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Welcome to <strong>MyBook</strong>, your one-stop destination for a world of knowledge and imagination...
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our mission is to make knowledge and stories accessible to everyone...
          </p>
        </div>
      </section>

      {/* Our Team / Best Books Section */}
      <section className="py-16 container mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Best Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
          {topBooks.map((book) => (
            <div key={book._id} className="bg-white shadow-lg rounded-lg p-6">
              <img src={book.imageUrl} alt={book.title} className="w-32 h-32 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="text-xl font-semibold">{book.title}</h3>
              <p className="text-gray-600">{book.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
