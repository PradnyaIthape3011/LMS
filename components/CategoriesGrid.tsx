"use client";

import React from "react";
import {
  Code2,
  Palette,
  Megaphone,
  Briefcase,
  LayoutDashboard,
  Database,
} from "lucide-react";

const CATEGORIES = [
  { title: "Development", count: 34, icon: Code2 },
  { title: "Design", count: 20, icon: Palette },
  { title: "Marketing", count: 12, icon: Megaphone },
  { title: "Business", count: 18, icon: Briefcase },
  { title: "UI/UX Development", count: 12, icon: LayoutDashboard },
  { title: "Data Science", count: 21, icon: Database },
];

export default function CategoriesGrid() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-sky-50">
      
      {/* Decorative Background Blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Explore Top Categories
          </h3>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Discover in-demand skills across technology, business, and creative fields.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;

            return (
              <div
                key={c.title}
                className="
                  group relative rounded-2xl p-[1px]
                  bg-gradient-to-br from-orange-400/40 to-sky-400/40
                  hover:from-orange-500 hover:to-sky-500
                  transition-all duration-300
                "
              >
                {/* Inner Card */}
                <div
                  className="
                    relative h-full rounded-2xl p-5
                    bg-white/70 backdrop-blur-xl
                    border border-white/40
                    text-center cursor-pointer
                    transform transition-all duration-300
                    group-hover:-translate-y-2
                    group-hover:shadow-2xl
                  "
                >
                  {/* Icon Badge */}
                  <div className="mx-auto mb-4 w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-sky-500 text-white flex items-center justify-center shadow-lg">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="text-sm font-extrabold text-slate-900 tracking-wide">
                    {c.title}
                  </div>

                  <div className="text-xs text-slate-600 mt-1 font-medium">
                    {c.count}+ Courses
                  </div>

                  {/* Soft Hover Glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-orange-500/10 to-sky-500/10" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
