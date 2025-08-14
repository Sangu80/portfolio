'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

export function Presentation() {
  // Personal information
  const profile = {
    name: 'Sangmeshwar Kanaje',
    age: '24 years old',
    location: 'Sydney, Australia',
    // Add a newline character after the emoji
    description:
      "I'm Sangmeshwar Kanaje, a 24-year-old Data Scientist and Engineer based in Sydney, Australia. I hold a Master's in Data Science and Innovation from the University of Technology Sydney. I recently completed my role as Data Analyst/Engineer at Star Phones Technology.\n\nWinner of UTS Capstone Project 2024 and recipient of the Postgraduate Academic Excellence Scholarship. Passionate about building scalable data solutions using Python, ML, and cloud platforms. Currently seeking new opportunities in data science and AI/ML engineering.",
    src: '/IMG_3267.JPG',
    fallbackSrc:
      'https://images.unsplash.com/photo-1610216705422-caa3fcb6d158?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3',
  };

  // Animation variants for text elements
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Animation for the entire paragraph rather than word-by-word
  const paragraphAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        delay: 0.2,
      },
    },
  };

  return (
    <div className="mx-auto w-full max-w-5xl py-6 font-sans">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        {/* Image section - Creative styling */}
        <div className="relative mx-auto w-full max-w-xs">
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-gradient-to-br from-green-400 to-blue-500 opacity-15 blur-xl"></div>
            
            {/* Main image container */}
            <div className="relative aspect-square w-64 mx-auto overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
              <motion.div
                initial={{ scale: 0.92, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="h-full w-full"
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <Image
                  src={profile.src}
                  alt={profile.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover object-center"
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.src = profile.fallbackSrc;
                  }}
                />
              </motion.div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              className="absolute top-8 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              Data Scientist 🚀
            </motion.div>
            
            <motion.div 
              className="absolute bottom-8 -left-2 bg-gradient-to-r from-green-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            >
              AI/ML Expert ⚡
            </motion.div>
          </div>
        </div>

        {/* Text content section - Enhanced creative styling */}
        <div className="flex flex-col space-y-6 relative">
          {/* Background decorative elements */}
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 opacity-10 blur-2xl"></div>
          
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="relative"
          >
            {/* Animated greeting */}
            <motion.div 
              className="inline-block mb-2"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
            >
              <span className="text-4xl">👋</span>
            </motion.div>
            
            <h1 className="from-foreground to-muted-foreground bg-gradient-to-r bg-clip-text text-2xl font-bold text-transparent md:text-4xl mb-2">
              {profile.name}
            </h1>
            
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
              <motion.div 
                className="flex items-center gap-2 text-muted-foreground"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-lg">🎂</span>
                <p>{profile.age}</p>
              </motion.div>
              
              <div className="bg-border hidden h-2 w-2 rounded-full md:block animate-pulse" />
              
              <motion.div 
                className="flex items-center gap-2 text-muted-foreground"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-lg">📍</span>
                <p>{profile.location}</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={paragraphAnimation}
            className="relative"
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800/30 shadow-lg">
              <p className="text-foreground leading-relaxed whitespace-pre-line text-base">
                {profile.description}
              </p>
            </div>
          </motion.div>

          {/* Enhanced Tags/Keywords section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="relative"
          >
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
              <span className="text-lg">🛠️</span>
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Python', 'Machine Learning', 'AWS/GCP', 'Data Engineering', 'Power BI', 'SQL', 'Deep Learning', 'NLP'].map(
                (tag, index) => (
                  <motion.span
                    key={tag}
                    className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: "rgb(59 130 246 / 0.1)",
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tag}
                  </motion.span>
                )
              )}
            </div>
            
            {/* Achievement badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              <motion.div 
                className="flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 text-yellow-800 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-700 rounded-full px-3 py-1 text-xs font-medium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                🏆 UTS Capstone Winner 2024
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-700 rounded-full px-3 py-1 text-xs font-medium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                🎓 Academic Excellence Scholarship
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Presentation;
