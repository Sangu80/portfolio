import { tool } from 'ai';
import { z } from 'zod';

export const getExperience = tool({
  description:
    'This tool returns detailed information about Sangmeshwar\'s professional work experience, including his completed role at Star Phones Technology and previous internships. Use this when users ask about work experience, professional background, or career history.',
  parameters: z.object({}),
  execute: async () => {
    return {
      workExperience: {
        currentStatus: "Recently completed role at Star Phones Technology, seeking new opportunities in data science and AI/ML engineering",
        totalExperience: "2+ years of professional experience in data science and engineering",
        positions: [
          {
            company: "Star Phones Technology Pty Ltd",
            position: "Data Analyst/Data Engineer",
            duration: "June 2023 - August 2025",
            location: "Sydney, Australia",
            type: "Full-time",
            status: "Recently Completed",
            description: "Led data engineering and analytics initiatives for telecommunications technology company, driving business insights through advanced data solutions.",
            keyAchievements: [
              "Engineered time-series forecasts with Python, XGBoost, Prophet; optimized inventory using SQL and pandas",
              "Automated AWS CI/CD workflows, boosting stock allocation 20% and cutting overstock 15%",
              "Designed automated ETL/ELT pipelines with Python, Airflow, and SQL",
              "Created dynamic Power BI dashboards, increasing forecasting accuracy 25%, reducing manual work 30%",
              "Successfully completed 2+ years of impactful data engineering and analytics work"
            ],
            technologies: ["Python", "XGBoost", "Prophet", "SQL", "Pandas", "AWS", "Airflow", "Power BI", "ETL/ELT"]
          },
          {
            company: "Softora Technologies Pvt. Ltd",
            position: "Data Scientist Intern",
            duration: "August 2021 - February 2022",
            location: "Remote",
            type: "Internship",
            status: "Completed",
            description: "Developed machine learning solutions and automated data pipelines for business intelligence applications.",
            keyAchievements: [
              "Implemented supervised ML models with Python, scikit-learn, XGBoost, Prophet",
              "Automated scalable ELT pipelines and dashboards using SQL, PySpark, Power BI",
              "Executed NLP tasks and deployed solutions on AWS (S3, EC2) and GCP (BigQuery, Vertex AI)"
            ],
            technologies: ["Python", "scikit-learn", "XGBoost", "Prophet", "SQL", "PySpark", "Power BI", "NLP", "AWS", "GCP"]
          },
          {
            company: "Career Launcher",
            position: "Machine Learning Intern",
            duration: "June 2020",
            location: "Remote",
            type: "Internship",
            status: "Completed",
            description: "Built machine learning models for financial analysis and algorithmic trading optimization.",
            keyAchievements: [
              "Built regression models with 90% accuracy, applied OLS for Beta values",
              "Evaluated 5+ trading algorithms, clustered 200+ stocks using K-Means for portfolio optimization"
            ],
            technologies: ["Python", "Machine Learning", "Regression Analysis", "K-Means", "Financial Modeling"]
          }
        ],
        seekingOpportunities: [
          "Data Science positions",
          "AI/ML Engineering roles",
          "Data Analytics positions",
          "Cloud Engineering roles",
          "Senior Data positions"
        ],
        highlights: [
          "2+ years at Star Phones Technology - significant impact on inventory optimization and forecasting",
          "Master's degree in Data Science and Innovation from UTS",
          "UTS Capstone Project Winner 2024",
          "Postgraduate Academic Excellence Scholarship recipient",
          "Strong experience across the full data science lifecycle",
          "Proven track record in production ML systems and cloud infrastructure"
        ]
      }
    };
  },
});
