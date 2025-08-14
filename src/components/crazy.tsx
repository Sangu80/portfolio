'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Trophy, Plane } from 'lucide-react';

const Crazy = () => {
  const hobbies = [
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Table Tennis Enthusiast",
      description: "Love the strategy and lightning-fast reflexes required! There's something addictive about that perfect spin serve.",
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Basketball Player",
      description: "Perfect sport for teamwork and staying fit. Nothing beats the satisfaction of a perfect three-pointer!",
      color: "bg-orange-50 text-orange-700 border-orange-200"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Explorer at Heart",
      description: "Always planning the next adventure - from hidden gems in Sydney to weekend trips around Australia and international destinations.",
      color: "bg-green-50 text-green-700 border-green-200"
    }
  ];

  return (
    <div className="mx-auto w-full space-y-6">
      <div className="mb-8">
        <h2 className="text-foreground text-3xl font-semibold md:text-4xl mb-4">
          What I Do for Fun 🎯
        </h2>
        <p className="text-muted-foreground text-lg">
          When I'm not crunching data, you'll find me staying active and exploring the world!
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {hobbies.map((hobby, index) => (
          <motion.div
            key={hobby.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`p-6 rounded-2xl border ${hobby.color} hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center gap-3 mb-4">
              {hobby.icon}
              <h3 className="text-lg font-semibold">{hobby.title}</h3>
            </div>
            <p className="text-sm leading-relaxed">{hobby.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-6 rounded-2xl border border-purple-200 dark:border-purple-800/30"
      >
        <div className="flex items-center gap-3 mb-4">
          <Plane className="h-6 w-6 text-purple-600" />
          <h3 className="text-lg font-semibold text-purple-800 dark:text-purple-200">
            Fun Connection
          </h3>
        </div>
        <p className="text-purple-700 dark:text-purple-300 text-sm leading-relaxed">
          I find the same analytical thinking I use in data science applies perfectly to table tennis strategy and travel planning. 
          Whether it's reading an opponent's serve or planning the perfect itinerary, it's all about pattern recognition and optimization! 🧠
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center"
      >
        <p className="text-muted-foreground text-sm">
          Always up for a game of table tennis or sharing travel recommendations! 🏓✈️
        </p>
      </motion.div>
    </div>
  );
};

export default Crazy;