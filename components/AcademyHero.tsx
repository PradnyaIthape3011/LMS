"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/common/button";

const backgroundImages = [
  "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1600&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80",
];

export default function AcademyHero() {
  const [currentBg, setCurrentBg] = useState(0);

  // Change background every 3 seconds (change to 1000 for 1 sec)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundImages.length);
    }, 1700);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-[85vh] pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background Images with Fade */}
      {backgroundImages.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentBg ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt="Online learning background"
            fill
            priority={index === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Build skills with
          <br />
          <span className="text-lms-400">Online Courses</span>
        </h1>

        <p className="mt-6 text-slate-200 max-w-2xl mx-auto">
          Deliver on-demand and live learning experiences with courses, quizzes,
          and certificates—an LMS built for institutes, corporations and trainers.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#demo">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg">
              Explore Courses
            </Button>
          </a>

          <a
            href="#features"
            className="text-white font-medium underline underline-offset-4 hover:text-orange-400 transition"
          >
            See Features
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="stat-star-frame animate-float bg-white/20 backdrop-blur-xl rounded-full py-6 px-6">
            <div className="text-3xl font-bold text-white">12k+</div>
            <div className="text-sm text-white/80 mt-1">Learners</div>
          </div>

          <div className="stat-star-frame animate-float-slow bg-white/20 backdrop-blur-xl rounded-full py-6 px-6">
            <div className="text-3xl font-bold text-white">150+</div>
            <div className="text-sm text-white/80 mt-1">Courses</div>
          </div>

          <div className="stat-star-frame animate-float-slower bg-white/20 backdrop-blur-xl rounded-full py-6 px-6">
            <div className="text-3xl font-bold text-white">95%</div>
            <div className="text-sm text-white/80 mt-1">Satisfaction</div>
          </div>
        </div>
      </div>

    </section>
  );
}
