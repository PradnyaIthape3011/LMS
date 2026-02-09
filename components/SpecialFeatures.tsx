

// "use client";

// import React from "react";
// import { motion, Variants } from "framer-motion";

// import { Feature } from "@/app/types/features";
// import mockData from "../lib/data/LMSContent.json";

// import {
//   Users,
//   Database,
//   MessageSquare,
//   Shield,
//   TrendingUp,
//   Mail,
//   ShoppingCart,
//   BarChart2,
//   FileText,
//   RefreshCw,
//   DollarSign,
//   LucideIcon,
// } from "lucide-react";

// // Icon Mapping
// const IconMap: Record<string, LucideIcon> = {
//   Users,
//   Database,
//   MessageSquare,
//   Shield,
//   TrendingUp,
//   Mail,
//   ShoppingCart,
//   BarChart2,
//   FileText,
//   RefreshCw,
//   DollarSign,
// };

// // Gradient Palette
// const gradientPalette = [
//   "from-blue-500 to-cyan-400",
//   "from-purple-500 to-pink-400",
//   "from-orange-500 to-red-400",
// ];

// // Container animation variants
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
// };

// // Card animation variants
// const cardVariants: Variants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
// };

// // Card Component
// const Card = ({
//   icon: Icon,
//   title,
//   description,
//   gradient,
//   className = "",
// }: {
//   icon: LucideIcon;
//   title: string;
//   description: string;
//   gradient: string;
//   className?: string;
// }) => (
//   <motion.div
//     variants={cardVariants}
//     whileHover={{ y: -5 }}
//     className={`bg-white rounded-3xl shadow-xl border border-slate-100 p-4 flex flex-col h-full ${className}`}
//   >
//     <div
//       className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${gradient} mb-4`}
//     >
//       <Icon className="w-7 h-7 text-white" />
//     </div>

//     <h3 className="text-2xl font-bold text-slate-800 mb-3 line-clamp-1">
//       {title}
//     </h3>

//     <p className="text-base text-slate-600 flex-grow leading-relaxed line-clamp-4">
//       {description}
//     </p>
//   </motion.div>
// );

// // Main Component
// export default function SpecialFeatures() {
//   // Get features from JSON and filter by "special" category
//   // const allFeatures: Feature[] = mockData.features;
//   const allFeatures = mockData.features as Feature[];
//   const specialFeatures = allFeatures.filter((f) => f.category === "special");

//   return (
//     <section className="py-12 lg:py-16 px-6 bg-white relative">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-4xl lg:text-5xl font-bold mb-3">
//             <span className="text-slate-900">Our </span>
//             <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
//               Special Features
//             </span>
//           </h2>
//           <p className="text-lg text-slate-600">
//             Advanced capabilities that set us apart from the competition.
//           </p>
//         </motion.div>

//         {/* Features Grid */}
//         <motion.div
//           className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//         >
//           {specialFeatures.map((feature, index) => {
//             const IconComponent =
//               feature.icon && IconMap[feature.icon] ? IconMap[feature.icon] : Users;
//             const gradient = gradientPalette[index % gradientPalette.length];

//             return (
//               <Card
//                 key={feature.title}
//                 icon={IconComponent}
//                 title={feature.title}
//                 description={feature.description}
//                 gradient={gradient}
//                 className="h-full"
//               />
//             );
//           })}
//         </motion.div>
//       </div>
//     </section>
//   );
// }
"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

import { Feature } from "@/app/types/features";

import {
  Users,
  Database,
  MessageSquare,
  Shield,
  TrendingUp,
  Mail,
  ShoppingCart,
  BarChart2,
  FileText,
  RefreshCw,
  DollarSign,
  Check,
  Zap,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

// Icon Mapping
const IconMap: Record<string, LucideIcon> = {
  Users,
  Database,
  MessageSquare,
  Shield,
  TrendingUp,
  Mail,
  ShoppingCart,
  BarChart2,
  FileText,
  RefreshCw,
  DollarSign,
};

// Gradient Palette
const gradientPalette = [
  "linear-gradient(135deg, #6D5DFB 0%, #928BFF 100%)",
  "linear-gradient(135deg, #FF8A00 0%, #FFC000 100%)",
  "linear-gradient(135deg, #00C6FF 0%, #0072FF 100%)",
  "linear-gradient(135deg, #FF5F6D 0%, #FFC371 100%)",
];

// Container animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

// Card animation variants
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
};

// Card Component
const Card = ({
  icon: Icon,
  title,
  description,
  gradient,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  className?: string;
}) => (
  <motion.div
    variants={cardVariants}
    whileHover={{ y: -5 }}
    className={`bg-white rounded-3xl shadow-xl border border-slate-100 p-4 flex flex-col h-full ${className}`}
  >
    <div
      className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${gradient} mb-4`}
    >
      <Icon className="w-7 h-7 text-white" />
    </div>

    <h3 className="text-2xl font-bold text-slate-800 mb-3 line-clamp-1">
      {title}
    </h3>

    <p className="text-base text-slate-600 flex-grow leading-relaxed line-clamp-4">
      {description}
    </p>
  </motion.div>
);

// Main Component
export default function SpecialFeatures() {
  // Hard-coded custom LMS features to replace the previous "special" features section
  const customFeatures = [
    {
      title: "Custom branding & domain",
      description: "White-label solutions with your branding and a custom domain.",
    },
    {
      title: "Feature customization",
      description: "Tailor workflows, roles, and capabilities to your needs.",
    },
    {
      title: "API & third-party integration",
      description: "Connect with tools and services using APIs and plugins.",
    },
    {
      title: "Ongoing support & upgrades",
      description: "Reliable support and continuous platform improvements.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-3">
            <span className="text-slate-900">Custom </span>
            <span className="text-[#FF7A59]">LMS Solutions</span>
          </h2>

          <h4 className="text-lg text-[#FF7A59] font-semibold mb-3">
            Customized as Per Your Needs
          </h4>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We design LMS platforms based on your brand and requirements.
          </p>
        </motion.div>

        {/* Feature Cards — styled similar to AmazingFeatures, with orange hover and white text */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {customFeatures.map((f, i) => {
            // Pick icon per index to give variety similar to AmazingFeatures
            const icons = [FileText, Zap, Database, RefreshCw] as any;
            const IconComponent = icons[i] || Check;
            const gradient = gradientPalette[i % gradientPalette.length];

            return (
              <motion.div
                key={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className="p-6 rounded-2xl bg-white flex flex-col gap-4 items-center text-center border border-transparent hover:shadow-lg hover:-translate-y-1 transition-transform duration-200"
              >
                {/* ICON */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-white"
                  style={{ background: gradient }}
                >
                  <IconComponent size={26} />
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold text-slate-900 mt-2">
                  {f.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm text-slate-600 mt-1">{f.description}</p>

                {/* Learn More link */}
                <a href="#contact" className="mt-4 text-[#FF7A59] font-medium inline-flex items-center gap-2 hover:underline">
                  Learn More
                  <ArrowRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Optional CTA */}
        <div className="mt-8 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF7A59] text-white rounded-full font-semibold shadow-lg hover:shadow-xl">
            Get a Custom Demo
          </a>
        </div>
      </div>
    </section>
  );
}
