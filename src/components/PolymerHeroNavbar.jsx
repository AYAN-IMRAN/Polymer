import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; 
import logo from '../assets/logo.png'; 

function PolymerHeroNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative w-[96%] min-h-[80vh] bg-gradient-to-r from-[#FBD7FE] to-[#FDDCD6] rounded-md mt-4 gap-10 flex flex-col items-center py-6 overflow-visible">
      
      {/* Navbar */}
      <nav className="w-[90%] max-w-7xl h-16 bg-white flex items-center justify-between px-6 rounded-lg shadow-md mt-1">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Polymer Logo" className="h-8 w-auto" />
          <span className="text-black font-semibold text-lg">Polymer</span>
        </div>

        {/* Center Links (Desktop) */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-black transition">Features</a></li>
          <li><a href="#" className="hover:text-black transition">Pricing</a></li>
          <li><a href="#" className="hover:text-black transition">Blog</a></li>
        </ul>

        {/* Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <button className="py-2 px-4 bg-gray-200 rounded-md font-semibold hover:bg-gray-300 transition">Log in</button>
          <button className="py-2 px-4 bg-black text-white rounded-md font-semibold hover:bg-gray-800 transition">Sign up free</button>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden flex items-center justify-center p-2 rounded-md hover:bg-gray-100 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden w-[90%] max-w-7xl bg-white rounded-lg shadow-md mt-2 p-4 flex flex-col gap-4 text-center">
          <a href="#" className="hover:text-black transition">Features</a>
          <a href="#" className="hover:text-black transition">Pricing</a>
          <a href="#" className="hover:text-black transition">Blog</a>
          <div className="flex flex-col gap-3 mt-2">
            <button className="py-2 px-4 bg-gray-200 rounded-md font-semibold hover:bg-gray-300 transition">Log in</button>
            <button className="py-2 px-4 bg-black text-white rounded-md font-semibold hover:bg-gray-800 transition">Sign up free</button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-12 px-4 max-w-3xl gap-4">
        <h4 className="text-gray-600 text-lg">Introducing Polymer</h4>
        <h1 className="text-black text-4xl md:text-5xl font-bold leading-tight">Hiring made simple</h1>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Polymer gives you a beautiful site to display your job openings, 
          powerful applicant tracking software for candidate relationship 
          management, and automatic distribution to top job boards to attract great people.
        </p>
        <button className="py-3 px-6 bg-black text-white rounded-md font-semibold hover:bg-gray-800 transition">
          Sign up free
        </button>
      </div>

      {/* Hero Image  */}
      <div className="relative w-full flex justify-center">
        <img
          src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbillboard.5d18896b.png&w=1494&q=75"
          alt="Polymer App Screenshot"
          className="relative z-10 w-[90%] md:w-[80%] max-w-5xl rounded-lg shadow-lg -mb-32 mt-8"
        />
      </div>
    </header>
  );
}

export default PolymerHeroNavbar;
