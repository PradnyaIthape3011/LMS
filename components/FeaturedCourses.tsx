"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface Course {
  id: string;
  title: string;
  author: string;
  duration: string;
  price: string;
  image: string;
}

export default function FeaturedCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/data/courses.json")
      .then((r) => r.json())
      .then((data) => setCourses(data))
      .catch(() => setCourses([]));
  }, []);

  const handleImageError = (id: string, url?: string) => {
    console.warn(`Course image failed to load for id=${id}`, url);
    setFailed((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-slate-800">Featured Courses</h3>
          <a href="#demo" className="text-sm text-lms-600 font-medium">
            View all courses →
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div key={c.id} className="bg-white border rounded-lg shadow-sm overflow-hidden">
              <div className="w-full h-40 relative">
                {!failed[c.id] ? (
                  c.image && c.image.startsWith("http") ? (
                    // Use a plain <img> for external images so build won't fail if the remote image is missing
                    // Also use onError to gracefully fallback to placeholder at runtime
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(c.id, c.image)}
                    />
                  ) : (
                    <Image
                      src={c.image || "/images/course-placeholder.svg"}
                      alt={c.title}
                      fill
                      className="object-cover"
                      onError={() => handleImageError(c.id, c.image)}
                    />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <Image src="/images/course-placeholder.svg" alt="placeholder" width={800} height={260} className="object-contain" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="text-sm text-slate-500">{c.author} • {c.duration}</div>
                <h4 className="mt-2 font-semibold text-slate-900">{c.title}</h4>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-lg font-bold text-slate-900">{c.price}</div>
                  <button className="text-sm bg-lms-600 text-white px-3 py-1 rounded-md">Enroll</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
