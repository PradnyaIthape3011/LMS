"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, CheckCircle2, Star, Users, ShieldCheck } from "lucide-react";
import Card from "./common/Card";

interface Video {
  id: string;
  title: string;
  description: string;
}

interface Feature {
  title: string;
  description?: string;
  category?: string;
  icon?: string;
  order?: number;
}

interface ShopcareContent {
  videos: Video[];
  features?: Feature[];
  [key: string]: any;
}

export default function ProductDemo() {
  const [mounted, setMounted] = useState(false);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);

    const fetchData = async () => {
      try {
        const res = await fetch("/LMSContent.json");
        const data: ShopcareContent = await res.json();
        setVideos(data.videos || []);

        if (data.features) {
          setFeatures(data.features.map((f) => f.title));
        }
      } catch (err) {
        console.error("Failed to fetch content:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (!mounted) return null;
  if (loading)
    return (
      <div className="text-center py-20 text-slate-600">Loading...</div>
    );

  const featuredVideo = videos[0];

  return (
    <section className="py-20 pb-12 px-6 bg-gradient-to-br from-orange-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-orange-600 to-cyan-500 bg-clip-text text-transparent">
              Why Choose Our Software?
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Quick walkthrough of our LMS features and how you can launch courses fast.
          </p>
        </motion.div>

        {featuredVideo ? (
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            
            {/* LEFT: Bigger Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:pr-6"
            >
              <Card gradient="from-orange-500 to-orange-400">
                <div className="p-0">
                  <img
                    src="/images/product-demo.jpg"
                    alt="Product demo"
                    className="w-full h-[360px] lg:h-[480px] object-cover rounded-2xl"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      if (!target.dataset.fallback) {
                        target.dataset.fallback = "true";
                        target.src =
                          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80";
                      }
                    }}
                  />

                  {/* Floating Play Badge */}
                {/*  <div className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
                    <Play className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-semibold text-slate-800">
                      Watch Product Demo
                    </span>
                  </div> */}
                </div>
              </Card>
            </motion.div>

            {/* RIGHT: Filled & Rich Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Value Box 
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Built for Training Success
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Our LMS helps institutes, trainers, and corporates manage
                  courses, track learners, and grow training revenue — all from
                  one powerful dashboard.
                </p>
              </div> */}

              {/* Features List */}
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="flex items-start gap-3 bg-white/70 backdrop-blur rounded-xl p-3 border border-slate-100"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-sm font-medium">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 text-center shadow border">
                  <Users className="w-6 h-6 mx-auto text-cyan-600 mb-1" />
                  <p className="text-sm font-semibold text-slate-800">
                    12k+ Learners
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center shadow border">
                  <Star className="w-6 h-6 mx-auto text-orange-500 mb-1" />
                  <p className="text-sm font-semibold text-slate-800">
                    4.9 Rating
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center shadow border">
                  <ShieldCheck className="w-6 h-6 mx-auto text-green-600 mb-1" />
                  <p className="text-sm font-semibold text-slate-800">
                    Secure LMS
                  </p>
                </div>
              </div>

              {/* CTA */}
              <a href="#contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-orange-600 to-[#FF7A59] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Contact Us Today
                </motion.button>
              </a>
            </motion.div>
          </div>
        ) : (
          <div className="text-center py-20 text-slate-600">
            No video available
          </div>
        )}
      </div>
    </section>
  );
}
