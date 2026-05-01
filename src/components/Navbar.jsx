import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
                  
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-900 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">
          Abhi<span className="text-blue-400">Dev</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300 font-medium items-center">
          <Link to="/" className="hover:text-white">
            Home
          </Link>

          <Link to="/about" className="hover:text-white">
            About
          </Link>

          {/* Skills → Home page ke section par scroll karega */}
          <a href="/#skills" className="hover:text-white">
            Skills
          </a>

          <Link to="/projects" className="hover:text-white">
            Projects
          </Link>

          <Link to="/contact" className="hover:text-white">
            Contact
          </Link>
        </ul>

        {/* Button */}
        <Link
          to="/contact"
          className="hidden md:block bg-blue-800 hover:bg-blue-900 text-white px-5 py-2 rounded-lg transition"
        >
          Hire Me
        </Link>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 px-6 pb-6">
          <ul className="flex flex-col space-y-4 text-gray-300 font-medium">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/about" className="hover:text-white">
              About
            </Link>

            <a href="/#skills" className="hover:text-white">
              Skills
            </a>

            <Link to="/projects" className="hover:text-white">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </ul>

          <Link
            to="/contact"
            className="block mt-4 bg-blue-800 hover:bg-blue-900 text-white px-5 py-2 rounded-lg text-center transition"
          >
            Hire Me
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


