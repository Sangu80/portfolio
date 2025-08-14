'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export function Contact() {
  // Contact information
  const contactInfo = {
    name: 'Sangmeshwar Kanaje',
    title: 'Data Scientist & Engineer',
    location: 'Sydney, Australia',
    email: 'devmlpygera80@gmail.com',
    phone: '+61 (Available on request)', // You can update this with your actual number
    handle: '@sangmeshwar.kanaje',
    socials: [
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/sangmeshwar-kanaje-242141170/',
        icon: '💼'
      },
      {
        name: 'GitHub',
        url: 'https://github.com/Sangu80',
        icon: '🐙'
      },
      {
        name: 'Email',
        url: 'mailto:devmlpygera80@gmail.com',
        icon: '📧'
      },
      {
        name: 'Portfolio',
        url: 'https://sangmeshwar-portfolio.vercel.app',
        icon: '🌐'
      },
    ],
  };

  // Function to handle opening links
  const openLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto mt-8 w-full">
      <div className="bg-accent w-full overflow-hidden rounded-3xl px-6 py-8 font-sans sm:px-10 md:px-16 md:py-12">
        {/* Header Section */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-foreground text-3xl font-semibold md:text-4xl">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              {contactInfo.title} • {contactInfo.location}
            </p>
          </div>
          <span className="mt-2 sm:mt-0 text-muted-foreground">
            {contactInfo.handle}
          </span>
        </div>

        {/* Contact Details */}
        <div className="mt-8 flex flex-col md:mt-10 space-y-6">
          {/* Email Section */}
          <div
            className="group cursor-pointer"
            onClick={() => openLink(`mailto:${contactInfo.email}`)}
          >
            <div className="flex items-center gap-1">
              <span className="text-lg font-medium text-blue-500 hover:underline sm:text-xl">
                📧 {contactInfo.email}
              </span>
              <ChevronRight className="h-5 w-5 text-blue-500 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
            <p className="text-muted-foreground text-sm mt-1">
              Feel free to reach out for collaborations, opportunities, or just to say hi!
            </p>
          </div>

          {/* Phone Section */}
          <div className="group">
            <div className="flex items-center gap-1">
              <span className="text-lg font-medium text-green-600 sm:text-xl">
                📱 {contactInfo.phone}
              </span>
            </div>
            <p className="text-muted-foreground text-sm mt-1">
              Available for phone calls and video meetings
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-foreground font-medium mb-3">Connect with me:</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-5 sm:gap-x-8">
              {contactInfo.socials.map((social) => (
                <button
                  key={social.name}
                  className="text-muted-foreground hover:text-foreground cursor-pointer text-sm transition-colors flex items-center gap-2 hover:scale-105 transform transition-transform"
                  onClick={() => openLink(social.url)}
                  title={social.name}
                >
                  <span>{social.icon}</span>
                  {social.name}
                </button>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800/30 mt-6">
            <h3 className="text-foreground font-semibold text-lg mb-2">
              Let's work together! 🚀
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              I'm currently open to new opportunities in data science, machine learning, and AI. 
              Whether you're looking for a full-time employee, consultant, or collaborator on an exciting project, 
              I'd love to hear from you.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openLink('mailto:devmlpygera80@gmail.com?subject=Collaboration Opportunity')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Send Email
              </button>
              <button
                onClick={() => openLink('https://www.linkedin.com/in/sangmeshwar-kanaje-242141170/')}
                className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Connect on LinkedIn
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
