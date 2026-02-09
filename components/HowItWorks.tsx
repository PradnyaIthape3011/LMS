"use client";

import React from "react";
import { Book, GraduationCap, Headphones } from "lucide-react";
import { motion } from "framer-motion";


export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-r from-orange-400 via-orange-300 to-sky-400 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
          How Does It Work
        </h2>
        <p className="text-black/80 max-w-2xl mx-auto mb-14">
          Simple steps to launch, manage, and grow your online training platform
          with our powerful LMS solution.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white/90 backdrop-blur p-8 text-center shadow-xl rounded-2xl">
            <div className="flex justify-center mb-4">
              <Book className="w-12 h-12 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black">
              Course Setup & Launch
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Create and publish courses in minutes. Upload videos, add quizzes,
              and organize content to launch your online training instantly.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/90 backdrop-blur p-8 text-center shadow-xl rounded-2xl">
            <div className="flex justify-center mb-4">
              <GraduationCap className="w-12 h-12 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black">
              Learner Access & Tracking
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Students get secure access to courses from any device. Track
              progress, attendance, and performance from one dashboard.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/90 backdrop-blur p-8 text-center shadow-xl rounded-2xl">
            <div className="flex justify-center mb-4">
              <Headphones className="w-12 h-12 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black">
              Support, Reports & Growth
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Generate reports, issue certificates, and get expert support to
              scale your training business with confidence.
            </p>
          </div>
        </div>

        {/* Learn More Button */}
        <div className="mt-12">
          <a href="#contact">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-black text-white px-8 py-3 text-sm font-semibold tracking-wide rounded-lg hover:bg-black/80 transition"
  >
    LEARN MORE
  </motion.button>
</a>

        </div>
      </div>
    </section>
  );
}
