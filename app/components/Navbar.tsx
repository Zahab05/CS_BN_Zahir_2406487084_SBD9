"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Layanan", href: "#hero" },
    { label: "Fitur", href: "#fitur" },
    { label: "FAQ", href: "#faq" },
    { label: "Hubungi Kami", href: "#kontak" },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${scrolled
          ? "shadow-md"
          : "shadow-sm"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between md:h-32">
          {/* Logo */}
          <Link href="/" className="flex items-center group" id="logo-link">
            <Image
              src="/bni-logo.png"
              alt="Bank BNI Logo"
              width={240}
              height={80}
              style={{ width: "auto", height: "80px" }}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="relative px-6 py-3 text-base font-bold text-gray-700 rounded-lg transition-all duration-200 hover:text-bni-teal hover:bg-bni-teal/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#hero"
              id="nav-cta-button"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bni-orange to-bni-orange-light px-8 py-3 text-base font-bold text-white shadow-md shadow-bni-orange/25 transition-all duration-300 hover:shadow-lg hover:shadow-bni-orange/30 hover:scale-105 active:scale-95"
            >
              Buka Rekening
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-button"
            className="md:hidden relative w-12 h-12 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              />
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isOpen ? "opacity-0" : ""
                  }`}
              />
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-4 py-3 text-lg font-bold text-gray-700 hover:bg-bni-teal/5 hover:text-bni-teal transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#hero"
            onClick={() => setIsOpen(false)}
            className="block mt-2 rounded-full bg-gradient-to-r from-bni-orange to-bni-orange-light px-6 py-4 text-center text-lg font-bold text-white shadow-md"
          >
            Buka Rekening
          </a>
        </div>
      </div>
    </nav>
  );
}
