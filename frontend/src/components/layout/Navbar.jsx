import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    "Home",
    "About",
    "Services",
    "Portfolio",
    "RMS",
    "Blog",
    "Contact",
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" className="w-12" alt="" />

          <div>
            <h1 className="font-bold text-2xl text-blue-900">PROEDGE</h1>

            <p className="text-green-600 text-sm">Digital Services</p>
          </div>
        </Link>

        <nav className="hidden lg:flex gap-8">
          {navLinks.map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="hover:text-blue-600 transition"
            >
              {item}
            </Link>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="hidden lg:block bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl"
        >
          Book Demo
        </motion.button>

        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ?
            <X />
          : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              >
                {item}
              </Link>
            ))}

            <button className="bg-blue-700 text-white rounded-xl py-3">
              Book Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
