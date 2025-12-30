import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Share from "../assets/Share.jpg";
import book1 from "../assets/book1.jpg";
import book2 from "../assets/book2.jpg";
import book3 from "../assets/book3.jpg";
import book4 from "../assets/book4.jpg";

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-gray-100 w-screen overflow-x-hidden min-h-screen flex flex-col">
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <Header activeSection={activeSection} 
               onAboutClick={() => scrollToSection(aboutRef)} 
               onContactClick={() => scrollToSection(contactRef)} />

        {/* Add padding-top to account for fixed header */}
        <div className="pt-20">
          {/* Hero Section */}
          <section id="home" className="min-h-screen">
            <div className="flex flex-col lg:flex-row items-center gap-8 ml-8 py-10 px-6">
              <div className="w-full md:w-2/3 text-center md:text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 font-serif leading-tight">
                  Buy & Sell Books with <span className="text-yellow-400">MyBook</span>
                </h1>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mt-4 text-yellow-400 font-sans">
                  From <span className="text-gray-900">Cluttered Shelves</span> to <span className="text-gray-900">Curated Reads</span>
                </h2>
                <p className="text-lg sm:text-xl mt-6 text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Join <span className="text-yellow-400">MyBook</span> to give books a second life! Buy, sell, and share your favorite reads effortlessly while making books more accessible to everyone.
                </p>
                <div className="mt-6" tabIndex={0}>
                  <button
                    onClick={() => navigate("/login")}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 bg-yellow-400 text-white text-xl font-bold py-6 px-9 rounded-full hover:bg-yellow-500 transition duration-300 shadow-lg"
                  >
                    Start Your Book Journey!
                  </button>
                </div>
              </div>
              <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative pr-3">
                <img
                  src={Share}
                  alt="Book Sharing"
                  width="400"
                  height="400"
                  loading="lazy"
                  className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto rounded-lg shadow-2xl mt-8"
                />
              </div>
            </div>
          </section>

          {/* Product Grid Section */}
          <section className="flex-1 container mx-auto py-10 px-6 w-full relative">
            <h2 className="text-3xl font-bold text-center mb-10">
              Empowering the world with <span className="text-yellow-400">The MyBook</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              <Card 
                title="Affordable Learning"  
                price="Cheapest Price"  
                image={book1} 
                description="Make education accessible by buying and selling books at lower prices. Get the knowledge you need without breaking the bank." 
              />  
              <Card 
                title="Give Books a Second Life"  
                price="Buy & Sell Used Books"  
                image={book2} 
                description="Reduce book waste by passing on your pre-loved books to new owners. Reuse, resell, and share knowledge effortlessly." 
              />  
              <Card 
                title="Eco-Friendly Reading"  
                price="Save Paper, Save Trees"  
                image={book3} 
                description="Support sustainability by minimizing paper waste. Choosing second-hand books helps save trees and reduce environmental impact." 
              />  
              <Card 
                title="Connect with Readers"  
                price="Join a Reading Community"  
                image={book4} 
                description="Join a thriving community of book lovers. Exchange stories, discover hidden gems, and make reading more social and engaging." 
              />  
            </div>
          </section>

          {/* About Section */}
          <section id="about" ref={aboutRef} className="py-16 bg-gradient-to-b from-white to-gray-50 relative">
            <div className="container mx-auto px-6">
              <h2 className="text-5xl font-bold text-center mb-16">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">MyBook</span>
              </h2>
              <div className="flex flex-col gap-16 max-w-4xl mx-auto">
                
                {/* Our Story */}
                <div className="text-center space-y-6">
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    Our Story
                  </h3>
                  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      MyBook was founded with a simple mission: to make books more accessible while promoting sustainability.
                      We believe that every book deserves a second life and every reader deserves access to affordable books.
                      <br /><br />
                      What started as a small community of readers trading books soon evolved into a platform that champions
                      eco-conscious reading habits. Today, MyBook is a growing movement of passionate readers who care about
                      the planet and the power of stories to transform lives.
                    </p>
                  </div>
                </div>

                {/* Our Mission */}
                <div className="text-center space-y-6">
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    Our Mission
                  </h3>
                  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      We aim to create a vibrant community where book lovers can easily buy, sell, and share their favorite reads,
                      reducing waste and making literature accessible to everyone.
                      <br /><br />
                      By bridging the gap between affordability and environmental consciousness, we empower people to read more,
                      spend less, and contribute to a sustainable future—one book at a time.
                    </p>
                  </div>
                </div>

                {/* Our Values */}
                <div className="text-center space-y-6">
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    Our Values
                  </h3>
                  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      At MyBook, we value sustainability, community, affordability, and trust. These principles guide every decision we make.
                      We believe in doing good while helping others discover the joy of reading.
                      <br /><br />
                      Whether it's reducing carbon footprints through book reuse or creating a safe space for readers to connect,
                      our values are the heart of everything we do.
                    </p>
                  </div>
                </div>

                {/* Why Choose Us */}
                <div className="text-center space-y-6">
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    Why Choose Us
                  </h3>
                  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      MyBook offers more than just affordable books. We offer a movement—a way to be a conscious reader.
                      With user-friendly features, reliable support, and a growing community, MyBook is the go-to platform
                      for book lovers who care about people and the planet.
                      <br /><br />
                      Join us and become part of a smarter, greener reading revolution.
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                  <div className="p-8 bg-white rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform">
                    <h4 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">1000+</h4>
                    <p className="text-gray-600 font-medium mt-2">Books Shared</p>
                  </div>
                  <div className="p-8 bg-white rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform">
                    <h4 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">500+</h4>
                    <p className="text-gray-600 font-medium mt-2">Happy Readers</p>
                  </div>
                  <div className="p-8 bg-white rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform">
                    <h4 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">50+</h4>
                    <p className="text-gray-600 font-medium mt-2">Cities Covered</p>
                  </div>
                  <div className="p-8 bg-white rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform">
                    <h4 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">24/7</h4>
                    <p className="text-gray-600 font-medium mt-2">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" ref={contactRef} className="py-16 bg-gradient-to-b from-white to-gray-50 relative">
            <div className="container mx-auto px-6">
              <h2 className="text-5xl font-bold text-center mb-16">
                Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Us</span>
              </h2>
              <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8">
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Message</label>
                    <textarea rows="4" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400"></textarea>
                  </div>
                  <button className="w-full bg-yellow-400 text-white py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Home;
