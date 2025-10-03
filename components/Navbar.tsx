"use client";

import Link from "next/link";
import { useState } from "react";
import WaitlistButton from "./WaitlistButton";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-orange-600">🍞</span>
              <span className="ml-2 text-xl font-bold text-gray-900">Bread Breakker</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/how-it-works" className="text-gray-700 hover:text-orange-600 transition">
              How It Works
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-orange-600 transition">
              About Us
            </Link>
            <WaitlistButton className="px-6 py-2" />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-orange-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link
              href="/how-it-works"
              className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md"
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md"
            >
              About Us
            </Link>
            <WaitlistButton fullWidth className="text-left px-3 py-2" />
          </div>
        </div>
      )}
    </nav>
  );
}
