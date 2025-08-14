import { tool } from 'ai';
import { z } from 'zod';

export const getPresentation = tool({
  description:
    'This tool returns a concise personal introduction of Sangmeshwar Kanaje. It is used to answer the question "Who are you?" or "Tell me about yourself"',
  parameters: z.object({}),
  execute: async () => {
    return {
      presentation:
        "I'm Sangmeshwar Kanaje, a 24-year-old Data Scientist and Engineer based in Sydney, Australia. I hold a Master's in Data Science and Innovation from University of Technology Sydney. I recently completed my role as Data Analyst/Engineer at Star Phones Technology, where I spent over 2 years building impactful data solutions. I'm passionate about AI/ML, data analytics, and building data-driven solutions that make a real impact. Currently seeking new opportunities in data science and AI/ML engineering.",
    };
  },
});
