import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png"; 

const Header = ({ activeSection }) => {
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-[#dfa674] text-white p-4 shadow-md fixed top-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link to="/" className="transform hover:scale-105 transition-transform duration-300">
            <div className="flex flex-row pl-4 items-center gap-2">
              <img 
                src={logo} 
                className="h-10 w-10 mix-blend-multiply hover:rotate-6 transition-transform duration-300" 
                alt="MyBook Logo"
              />
              <h1 className="text-3xl font-bold hover:text-yellow-300 transition-colors duration-300">
                MyBook
              </h1>
            </div>
          </Link>
        </h1>
        <nav>
          <ul className="flex space-x-8 pr-6">
            <li>
              <button
                onClick={() => scrollToSection('home')}
                className={`text-lg font-semibold relative px-2 py-1 transition duration-300
                  ${activeSection === 'home' ? 'text-yellow-300' : 'text-white hover:text-yellow-200'}
                  nav-link`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('about')}
                className={`text-lg font-semibold relative px-2 py-1 transition duration-300
                  ${activeSection === 'about' ? 'text-yellow-300' : 'text-white hover:text-yellow-200'}
                  nav-link`}
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('contact')}
                className={`text-lg font-semibold relative px-2 py-1 transition duration-300
                  ${activeSection === 'contact' ? 'text-yellow-300' : 'text-white hover:text-yellow-200'}
                  nav-link`}
              >
                Contact
              </button>
            </li>
            <li>
              <Link 
                to="/login"
                className="text-lg font-semibold relative px-2 py-1 transition duration-300
                  text-white hover:text-yellow-200 nav-link"
              >
                Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
