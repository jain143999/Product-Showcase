'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react'; // ✅ icon library (comes with Next.js setup)

export default function Header() {
  const [isVisible, setIsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <header
      className={`py-6 px-6 border-b border-slate-700 transition-all duration-500 ease-in-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
      }`}
      style={{ padding:"20px" } }
    >
      <div className="container mx-auto flex justify-between items-center ">
        {/* Logo + Brand */}
        <div className="flex items-center space-x-3 gap-x-10">
          <Image
            src="/logo.jpg"
            alt="TechSphere Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-2xl font-bold transition-transform hover:scale-105">
            TechSphere Pro
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex gap-6">
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">
                About
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {menuOpen && (
        <div className="md:hidden mt-4">
          <ul className="flex flex-col gap-4 text-center">
            <li>
              <a
                href="#"
                className="block py-2 hover:text-blue-400 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 hover:text-blue-400 transition-colors"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 hover:text-blue-400 transition-colors"
              >
                About
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
