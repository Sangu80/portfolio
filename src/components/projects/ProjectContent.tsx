'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface ProjectContentProps {
  description: string;
  techStack: string[];
  date: string;
  links: Array<{
    name: string;
    url: string;
  }>;
  images: string[];
}

export default function ProjectContent({
  description,
  techStack,
  date,
  links,
  images,
}: ProjectContentProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div className="space-y-6">
      {/* Project Images Carousel */}
      {images && images.length > 0 && (
        <div className="space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={images[currentImageIndex]}
              alt={`Project screenshot ${currentImageIndex + 1}`}
              fill
              className="object-cover"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/800x400/f3f4f6/6b7280?text=Project+Image';
              }}
            />
          </div>
          
          {/* Image navigation */}
          {images.length > 1 && (
            <div className="flex gap-2 justify-center">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentImageIndex === index
                      ? 'bg-blue-500'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Project Description */}
      <div className="space-y-4">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {description}
        </p>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>

        {/* Tech Stack */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.2 }}
              >
                <Badge
                  variant="secondary"
                  className="bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Links */}
        {links && links.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Links
            </h4>
            <div className="flex flex-wrap gap-3">
              {links.map((link, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  asChild
                  className="text-sm"
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    {link.name === 'GitHub' ? (
                      <Github className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                    {link.name}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
