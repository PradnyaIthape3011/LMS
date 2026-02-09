"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/common/button";
import Image from "next/image";
interface NavLink {
  name: string;
  href: string;
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Track scroll for navbar background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation links
  const navLinks: NavLink[] = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Benefits", href: "#benefits" },
    { name: "Why Us", href: "#demo" },
    // { name: "App", href: "#app" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
  ];

  // Smooth scroll function
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Adjust for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer"
          >
            {/* <img
              src={shopcare_logo}
              alt="LMS Logo"
              className="w-48 h-auto bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent"
            /> */}
            <Image
              src="https://soulsoft.in/wp-content/uploads/2021/10/Untitled-design-1-1.png"
              alt="SoulSoft Infotech"
              width={100}
              height={48}
              className="w-40 h-auto object-contain"
              priority
            />
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden lg:flex items-center space-x-8"
          >
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-slate-800 hover:text-lms-600 font-medium transition-colors relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-lms-600 to-[#FF7A59] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center space-x-4"
          >
            <a href="#demo" onClick={(e) => scrollToSection(e, "#demo") }>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-xl shadow-lg shadow-black/20 hover:shadow-xl transition-all px-1 py-3 text-base">
                Get a Free Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            {/*<a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="text-slate-700 hover:text-orange-600 font-medium transition-colors"
            >
              Start Your LMS Today
            </a>*/}
          </motion.div> 

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors text-black"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden pt-4 pb-2 space-y-2"
          >
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block px-4 py-2 text-slate-700 hover:bg-lms-50 hover:text-lms-600 rounded-lg transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-3">
  <a href="#demo" onClick={(e) => scrollToSection(e, "#demo")}>
    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-xl shadow-lg shadow-black/20 hover:shadow-xl transition-all py-3 text-base">
      Get a Free Demo
      <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </a>

  <a
    href="#contact"
    onClick={(e) => scrollToSection(e, "#contact")}
    className="w-full text-center text-slate-700 hover:text-orange-600 font-medium transition-colors"
  >
    Start Your LMS Today
  </a>
</div>

          </motion.div>
        )}
      </div>
    </nav>
  );
}
