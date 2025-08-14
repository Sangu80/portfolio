'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, TrendingUp } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      company: "Star Phones Technology Pty Ltd",
      position: "Data Analyst/Data Engineer",
      duration: "June 2023 - August 2025",
      location: "Sydney, Australia",
      type: "Full-time",
      description: "Led data engineering and analytics initiatives for telecommunications technology company, driving business insights through advanced data solutions.",
      achievements: [
        "Engineered time-series forecasts with Python, XGBoost, Prophet; optimized inventory using SQL and pandas",
        "Automated AWS CI/CD workflows, boosting stock allocation 20% and cutting overstock 15%",
        "Designed automated ETL/ELT pipelines with Python, Airflow, and SQL",
        "Created dynamic Power BI dashboards, increasing forecasting accuracy 25%, reducing manual work 30%",
        "Successfully completed 2+ years of impactful data engineering and analytics work"
      ],
      technologies: ["Python", "XGBoost", "Prophet", "SQL", "Pandas", "AWS", "Airflow", "Power BI", "ETL/ELT"],
      status: "completed"
    },
    {
      company: "Softora Technologies Pvt. Ltd",
      position: "Data Scientist Intern",
      duration: "August 2021 - February 2022",
      location: "Remote",
      type: "Internship",
      description: "Developed machine learning solutions and automated data pipelines for business intelligence applications.",
      achievements: [
        "Implemented supervised ML models with Python, scikit-learn, XGBoost, Prophet",
        "Automated scalable ELT pipelines and dashboards using SQL, PySpark, Power BI",
        "Executed NLP tasks and deployed solutions on AWS (S3, EC2) and GCP (BigQuery, Vertex AI)"
      ],
      technologies: ["Python", "scikit-learn", "XGBoost", "Prophet", "SQL", "PySpark", "Power BI", "NLP", "AWS", "GCP"],
      status: "completed"
    },
    {
      company: "Career Launcher",
      position: "Machine Learning Intern",
      duration: "June 2020",
      location: "Remote",
      type: "Internship",
      description: "Built machine learning models for financial analysis and algorithmic trading optimization.",
      achievements: [
        "Built regression models with 90% accuracy, applied OLS for Beta values",
        "Evaluated 5+ trading algorithms, clustered 200+ stocks using K-Means for portfolio optimization"
      ],
      technologies: ["Python", "Machine Learning", "Regression Analysis", "K-Means", "Financial Modeling"],
      status: "completed"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="mx-auto w-full py-8 font-sans">
      <motion.div
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Professional Experience</h2>
          <p className="text-muted-foreground">My journey in data science and engineering</p>
        </motion.div>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              {/* Company Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-semibold text-foreground">{exp.company}</h3>
                    </div>
                    <h4 className="text-lg font-medium text-primary mb-2">{exp.position}</h4>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                      <span className="px-2 py-1 bg-accent text-accent-foreground rounded-md text-xs">
                        {exp.type}
                      </span>
                      {exp.status === 'completed' && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-md text-xs">
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{exp.description}</p>

                {/* Achievements */}
                <div className="mb-4">
                  <h5 className="font-medium text-foreground mb-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    Key Achievements
                  </h5>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h5 className="font-medium text-foreground mb-2">Technologies Used</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-8 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-border"
        >
          <h3 className="text-xl font-semibold text-foreground mb-2">Ready for New Opportunities</h3>
          <p className="text-muted-foreground mb-4">
            Currently seeking new challenges in data science, AI/ML engineering, and data analytics
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">
              Data Science
            </span>
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">
              AI/ML Engineering
            </span>
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">
              Data Analytics
            </span>
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">
              Cloud Engineering
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Experience;
