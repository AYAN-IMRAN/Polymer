import React from "react";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="w-[96%] bg-black rounded-md py-16 px-12 md:px-18 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-12">

        {/* Logo + Description */}
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Polymer Logo" className="h-8 w-auto" />
            <span className="text-white font-semibold text-lg">Polymer</span>
          </div>
          <p className="text-gray-300 leading-relaxed mb-4">
            Polymer is the leading candidate platform for small businesses.
            Attract and hire great people.
          </p>
          <p className="text-gray-500 text-sm">© 2025 | A Curious Company</p>
        </div>

        {/* Links */}
        <div className="min-w-[150px]">
          <h4 className="font-semibold text-lg mb-4 text-white">Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">API</a></li>
            <li><a href="#">Sign up free</a></li>
            <li><a href="#">Log in</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="min-w-[150px]">
          <h4 className="font-semibold text-lg mb-4 text-white">Resources</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Help docs</a></li>
            <li><a href="#">Quick start guide</a></li>
            <li><a href="#">Changelog</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="min-w-[150px]">
          <h4 className="font-semibold text-lg mb-4 text-white">Company</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">About us</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Terms of service</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Discord</a></li>
            <li><a href="#">Twitter</a></li>
          </ul>
        </div>

        {/* Industries */}
        <div className="min-w-[150px]">
          <h4 className="font-semibold text-lg mb-4 text-white">Industries</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Crypto & Web3</a></li>
            <li><a href="#">Startups</a></li>
            <li><a href="#">FinTech</a></li>
          </ul>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
