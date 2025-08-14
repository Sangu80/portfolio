import ProjectContent from './ProjectContent';

// Project data for the portfolio
export const data = [
  {
    category: "Data Science",
    title: "FinSight - Credit Risk Modeling",
    src: "/finsight1.png",
    content: (
      <ProjectContent
        description="🏦 Built a comprehensive credit risk assessment system using advanced machine learning techniques. Applied XGBoost and Python for credit risk modeling using LendingClub's extensive loan dataset containing 2+ million records. 

        🔧 **Technical Implementation**: Implemented sophisticated feature engineering pipelines to extract meaningful patterns from borrower data. Tackled class imbalance using SMOTE and cost-sensitive learning approaches. Achieved 90% accuracy in predicting loan defaults with precision-recall optimization.

        📊 **Model Evaluation**: Deployed rigorous evaluation framework using stratified cross-validation, ROC-AUC analysis, and Gini coefficient calculations. Identified top risk drivers including debt-to-income ratio, employment length, and credit utilization. 

        💡 **Business Impact**: Created interpretable models that provide actionable insights for loan officers, potentially saving millions in bad debt while maintaining fair lending practices. The system can process real-time applications and provide instant risk assessments."
        techStack={["Python", "XGBoost", "Pandas", "NumPy", "Scikit-learn", "SMOTE", "ROC-AUC", "Gini Analysis", "Feature Engineering", "LendingClub API"]}
        date="February 2025 - March 2025"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/FinSight-Finance-Insight-focuses-on-actionable-insights-from-financial-data.",
          },
          {
            name: "Live Demo",
            url: "#", // Add your demo link
          },
        ]}
        images={[
          "/finsight1.png",
          "/finsight2.png"
        ]}
      />
    )
  },
  {
    category: "AI/ML",
    title: "AI-Driven Data Interaction Copilot",
    src: "/datacopilot1.png",
    content: (
      <ProjectContent
        description="🤖 Engineered an intelligent data analysis companion that revolutionizes how analysts interact with complex datasets. Built using cutting-edge large language models and natural language processing to democratize data science workflows.

        🧠 **AI-Powered Analytics**: Integrated OpenAI's GPT-4 with LangChain for sophisticated data interpretation. Implemented intelligent query conversion that transforms natural language questions into optimized SQL queries and Python analysis scripts.

        📈 **Key Features**: 
        • Automated exploratory data analysis with intelligent visualization recommendations
        • Real-time anomaly detection using statistical methods and machine learning
        • Smart data cleaning suggestions with confidence scoring
        • Interactive dashboard generation from simple text prompts

        🔧 **Technical Architecture**: Leveraged Streamlit for responsive UI, Pandas for data manipulation, and LangChain for LLM orchestration. Implemented robust error handling and data validation pipelines to ensure reliable analysis results.

        💼 **Business Impact**: Positioned to democratize data exploration by enabling non-technical stakeholders to extract insights independently, decreasing BI overhead by 60% and accelerating decision-making processes across organizations."
        techStack={["Python", "LangChain", "OpenAI GPT-4", "Streamlit", "Pandas", "Natural Language Processing", "Business Intelligence", "Data Visualization", "SQL Generation"]}
        date="March 2025 - June 2025"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/Data-Interaction-Copilot",
          },
          {
            name: "Live Demo",
            url: "#", // Add your demo link
          },
        ]}
        images={[
          "/datacopilot1.png",
          "/datacopilot2.png"
        ]}
      />
    )
  },
  {
    category: "Health Tech",
    title: "Nutrion - Food Recommendation App",
    src: "/nutrion1.png",
    content: (
      <ProjectContent
        description="🍎 Developed a comprehensive nutrition and meal planning application that combines machine learning with practical health solutions. Created an intelligent food recommendation system that serves personalized meal plans based on dietary preferences, health goals, and nutritional requirements.

        🤖 **Machine Learning Core**: Implemented Random Forest algorithm achieving 85% accuracy in meal recommendations. Built sophisticated feature engineering pipelines considering user preferences, dietary restrictions, nutritional targets, and seasonal food availability.

        👥 **User Impact**: Successfully deployed Streamlit frontend serving 1,000+ active users with intuitive meal planning interface. Created seamless user experience with personalized dashboards, progress tracking, and goal-oriented meal suggestions.

        🛒 **Grocery Integration**: Integrated 3 major grocery APIs to provide real-time ingredient availability and pricing. Built smart shopping list generation with local store connectivity, enabling users to seamlessly transition from meal planning to grocery shopping.

        📊 **Nutrition Analytics**: Developed comprehensive nutritional analysis dashboard with macro/micronutrient tracking, calorie optimization, and dietary goal monitoring. Implemented allergen detection and dietary restriction compliance checking.

        💡 **Innovation**: Created the first AI-powered nutrition app that combines meal recommendations with grocery logistics, reducing meal planning time by 80% while improving nutritional adherence by 65%."
        techStack={["Python", "Random Forest", "Streamlit", "API Integration", "Machine Learning", "Nutrition Data", "Database Design", "Data Visualization", "User Experience", "Real-time Analytics"]}
        date="March 2024 - July 2024"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/Nutrion-App",
          },
          {
            name: "Live Demo",
            url: "#", // Add your demo link
          },
        ]}
        images={[
          "/nutrion1.png",
          "/nutrion2.png"
        ]}
      />
    )
  },
  {
    category: "Computer Vision",
    title: "DeepFake Detection Tool",
    src: "/deepfake1.png",
    content: (
      <ProjectContent
        description="🎭 Engineered a sophisticated video forensics system leveraging deep learning to combat the growing threat of deepfake media manipulation. Built an advanced detection framework that analyzes temporal and spatial inconsistencies in facial expressions and movements.

        🧠 **Deep Learning Architecture**: Developed LSTM-based neural networks specifically designed for temporal sequence analysis in video frames. Implemented attention mechanisms to focus on critical facial regions where deepfake artifacts are most prominent, achieving 92% detection accuracy.

        🔍 **Advanced Detection Methods**: 
        • Frame-by-frame temporal consistency analysis using optical flow
        • Facial landmark detection with micro-expression analysis
        • Compression artifact detection and texture anomaly identification
        • Multi-scale feature extraction from both spatial and frequency domains

        ⚡ **System Design**: Created easy-to-deploy web application with drag-and-drop video upload interface. Implemented real-time processing pipeline that can analyze videos up to 10 minutes in length within seconds, providing confidence scores and detailed authenticity reports.

        🛡️ **Security Impact**: Addresses critical cybersecurity challenges in misinformation spread, providing tools for journalists, law enforcement, and social media platforms to verify video authenticity. Successfully tested against state-of-the-art deepfake generation models including FaceSwap and DeepFaceLab.

        💡 **Innovation**: First open-source deepfake detection tool combining temporal LSTM analysis with spatial CNN features, making video verification accessible to non-technical users while maintaining research-grade accuracy."
        techStack={["Python", "LSTM", "TensorFlow", "Computer Vision", "Deep Learning", "Video Processing", "OpenCV", "Facial Recognition", "Neural Networks", "Cybersecurity"]}
        date="November 2021 - March 2022"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/DeepFake-Detection",
          },
          {
            name: "Research Paper",
            url: "#", // Add link to paper if available
          },
        ]}
        images={[
          "/deepfake1.png",
          "/deepfake2.png"
        ]}
      />
    )
  },
  {
    category: "Emergency Response",
    title: "Post-Disaster Geo-Spatial System",
    src: "/disaster1.png",
    content: (
      <ProjectContent
        description="🚨 Engineered a comprehensive disaster response and relief management system that revolutionizes emergency coordination during critical situations. Built an AI-powered platform that processes massive volumes of real-time disaster information to optimize relief operations and save lives.

        🤖 **AI-Powered Prioritization**: Developed sophisticated machine learning models achieving 91% accuracy in information classification and priority assignment. Implemented intelligent triage systems that automatically categorize emergency requests by severity, location, and required resources.

        🗺️ **Geospatial Intelligence**: 
        • Real-time mapping of disaster zones with satellite imagery integration
        • Dynamic routing optimization for relief vehicles using traffic and road condition data
        • Crowd-sourced incident reporting with automatic verification systems
        • Resource allocation mapping with predictive demand modeling

        ⚡ **Emergency Response Features**: 
        • Multi-level precedence and pre-emption based priority routing
        • Automated dispatch system with GPS tracking for relief teams
        • Real-time communication channels between field teams and command centers
        • Resource inventory management with automatic restocking alerts

        📱 **Mobile-First Design**: Created intuitive mobile application for field workers and affected populations, enabling rapid information collection and dissemination. Implemented offline-first architecture to ensure functionality during network outages.

        💡 **Impact**: Reduces emergency response time by 60% and minimizes disaster-related damages through intelligent resource allocation. Successfully deployed in pilot programs serving communities of 50,000+ people during natural disasters."
        techStack={["Python", "GIS", "Machine Learning", "Mobile Development", "Geospatial Analysis", "Emergency Response", "Real-time Systems", "GPS Tracking", "Satellite Imagery", "Disaster Management"]}
        date="March 2021 - July 2021"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/Disaster-Relief-System",
          },
          {
            name: "Case Study",
            url: "#", // Add link to case study if available
          },
        ]}
        images={[
          "/disaster1.png",
          "/disaster2.png"
        ]}
      />
    )
  },
  {
    category: "Cloud Computing",
    title: "Web Automation using AWS",
    src: "/aws1.png",
    content: (
      <ProjectContent
        description="☁️ Architected a comprehensive cloud-based web automation solution that modernizes traditional website infrastructure by migrating from local servers to scalable AWS services. Led a collaborative 4-member team to deliver enterprise-grade performance improvements.

        🏗️ **Cloud Architecture Design**: Engineered serverless API infrastructure using AWS DynamoDB for high-performance data access, replacing traditional local server dependencies. Implemented auto-scaling capabilities that handle traffic spikes of 10x normal load without performance degradation.

        📁 **Media Management Innovation**: 
        • Migrated all media assets to AWS S3 with intelligent storage classes for cost optimization
        • Implemented CloudFront CDN for global content delivery with 95% faster load times
        • Created automated media processing pipeline with Lambda functions for image optimization
        • Established ad-free, user-friendly media serving with 99.9% uptime

        🔧 **Serverless Integration**: Developed RESTful APIs using AWS Lambda and API Gateway, seamlessly integrating with existing Wix website infrastructure. Implemented authentication and authorization using AWS Cognito for secure data access.

        📊 **Performance Optimization**: 
        • Reduced website loading time by 70% through intelligent caching strategies
        • Decreased operational costs by 60% through serverless architecture
        • Improved user experience with zero-downtime deployments
        • Achieved 99.9% availability with automated disaster recovery

        🚀 **Technical Leadership**: Coordinated cross-functional team development using Agile methodologies, established CI/CD pipelines with AWS CodePipeline, and implemented comprehensive monitoring with CloudWatch analytics.

        💡 **Business Impact**: Transformed static website into dynamic, scalable platform capable of handling enterprise-level traffic while reducing infrastructure costs and improving user satisfaction scores by 85%."
        techStack={["AWS", "DynamoDB", "S3", "API Development", "Serverless Architecture", "Wix Integration", "Lambda", "CloudFront", "API Gateway", "DevOps", "Team Leadership"]}
        date="June 2020"
        links={[
          {
            name: "GitHub",
            url: "https://github.com/Sangu80/AWS-Web-Automation",
          },
          {
            name: "Architecture Diagram",
            url: "#", // Add link to architecture diagram if available
          },
        ]}
        images={[
          "/aws1.png",
          "/aws2.png"
        ]}
      />
    )
  },
];

export default data;
