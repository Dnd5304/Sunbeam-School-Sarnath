import React, { useState } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="sunbeam logo.png"
              alt="Sunbeam School Logo"
              className="w-12 h-12"
            />
            <div className="hidden sm:flex flex-col items-start">
             <span className="text-xl font-bold">Sunbeam School</span>
               <span className="text-sm font-medium text-gray-600">Sarnath</span>
                </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-secondary transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-secondary transition">
              About
            </Link>
            <Link to="/staff" className="hover:text-secondary transition">
              Mamber
            </Link>
            <Link to="/academics" className="hover:text-secondary transition">
              Academics
            </Link>
            <Link to="/contact" className="hover:text-secondary transition">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block hover:text-secondary transition py-2">
              Home
            </Link>
            <Link to="/about" className="block hover:text-secondary transition py-2">
              About
            </Link>
            <Link to="/staff" className="block hover:text-secondary transition py-2">
              Staff
            </Link>
            <Link to="/academics" className="block hover:text-secondary transition py-2">
              Academics
            </Link>
            <Link to="/contact" className="block hover:text-secondary transition py-2">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
