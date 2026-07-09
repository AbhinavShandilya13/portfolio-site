import { 
  Database, 
  BarChart3, 
  FileSearch, 
  Code2,
  LineChart,
  ClipboardCheck,
  Cloud,
  Cpu,
  Brain
} from 'lucide-react';
import React from 'react';

export const portfolioData = {
  about: {
    mission: "Transforming raw data into strategic assets.",
    description1: "I am a Data Analyst transitioning towards Data Engineering, with a strong foundation in systems engineering and cloud architectures.",
    description2: "I specialize in building scalable data pipelines, optimizing complex queries, and translating raw datasets into actionable insights using advanced analytics and AI.",
    heroDescription: "I specialize in building robust data pipelines, uncovering hidden patterns, and driving strategic decisions through advanced analytics and engineering.",
    education: {
      degree: "B.Tech in ECE",
      university: "SRM University",
      year: "2025"
    }
  },
  strengths: [
    { 
      title: "Data Analytics & ML", 
      desc: "Leveraging SQL, Python, and Machine Learning to drive data-centric decisions.", 
      icon: "LineChart"
    },
    { 
      title: "Data Engineering", 
      desc: "Building robust data pipelines, data modeling, and optimizing complex ETL processes.", 
      icon: "Database"
    },
    { 
      title: "Cloud & IoT Architecture", 
      desc: "Designing and deploying secure, real-time Cloud-to-Edge hybrid solutions.", 
      icon: "Cloud"
    }
  ],
  skills: [
    { title: "Data Analysis & Reporting", skills: ["SQL", "Power BI", "Tableau", "Advanced Excel", "KPI Analysis"], icon: "BarChart3" },
    { title: "Databases", skills: ["MySQL", "PostgreSQL", "NoSQL", "Joins", "Subqueries", "Window Functions"], icon: "Database" },
    { title: "Programming & Scripting", skills: ["Python (Pandas, NumPy)", "PL/SQL", "C++ (Embedded)"], icon: "Code2" },
    { title: "AI & Machine Learning", skills: ["Generative AI", "Machine Learning", "Prompt Engineering", "LLM Applications"], icon: "Brain" },
    { title: "Cloud & Infrastructure", skills: ["AWS (EC2, IoT Core, S3)", "REST APIs", "MQTT Protocol", "Cloud-to-Edge Architecture"], icon: "Cloud" },
    { title: "Business Concepts", skills: ["Industrial Automation", "Asset Management", "Churn Analysis", "Decision Support"], icon: "ClipboardCheck" },
    { title: "IoT & Embedded Systems", skills: ["ESP32", "I2C/PWM Protocols", "Mutual TLS", "Edge Computing"], icon: "Cpu" }
  ],
  projects: [
    {
      slug: "business-performance-analytics",
      title: "APEX Business Analysis & Insights",
      desc: "Analyzed 108K+ e-commerce records to uncover insights on sales trends, product performance, and loyalty programs using SQL and Power BI.",
      detailedDesc: "APEX is a fictional global e-commerce company that sells consumer electronics. This project uses a synthetic dataset containing over 108,000 records structured across multiple tables (Orders, Customers, Geo Lookup, Order Status).\n\nThe objective was to conduct initial data quality checks, clean the data using SQL, and synthesize the data to uncover actionable insights. The focus areas included Sales Trends Analysis (Revenue, AOV), Product Performance (concentration, returns), Loyalty Program Effectiveness, and Regional Comparisons.",
      tags: ["SQL", "Power BI", "DAX", "Data Cleaning"],
      image: "/projects/business-analytics.jpg",
      github: "https://github.com/AbhinavShandilya13/apex-business-analysis-powerbi",
      demo: "",
      features: [
        "Initial SQL data checks (duplicates, nulls, anomalies)",
        "Data cleaning and standardization pipeline",
        "Interactive Power BI Dashboard",
        "Loyalty program vs non-loyalty spend analysis",
        "Regional sales and product return behavior tracking"
      ]
    },
    {
      slug: "hr-workforce-analytics",
      title: "HR Attrition Dashboard",
      desc: "Analyzed HR employee data to identify attrition patterns and high-risk segments to support data-driven retention strategies.",
      detailedDesc: "This project focuses on identifying why employees leave and which groups are most at risk of attrition. Using a dataset containing demographic, role, and attrition-related attributes, the project leverages Python for data cleaning and preprocessing.\n\nThe resulting dashboard provides clear insights into attrition rates across various departments and age groups, helping stakeholders monitor workforce trends through custom KPIs.",
      tags: ["Python", "Tableau", "Automation"],
      image: "/projects/hr-workforce.jpg",
      github: "https://github.com/AbhinavShandilya13/hr-attrition-dashboard",
      demo: "",
      features: [
        "Data cleaning and preprocessing with Python",
        "Attrition rate analysis by department and age group",
        "High-risk employee segment identification",
        "Custom KPI creation for workforce monitoring"
      ]
    },
    {
      slug: "customer-churn-segmentation",
      title: "Bank Customer Churn Analysis",
      desc: "Investigated a 20.4% churn rate among 10,000 bank customers to identify key drivers and provide actionable retention recommendations.",
      detailedDesc: "Addressing a critical business problem for a fictional bank experiencing a 20.4% customer churn rate. With an average customer balance of $76.5K, this attrition represents approximately $155 Million in withdrawn funds.\n\nBy analyzing a dataset of 10,000 customers, this project moves beyond raw numbers to understand the specific segments and behaviors driving churn. The final output provides the bank with a data-driven roadmap to improve customer retention strategies and protect its bottom line.",
      tags: ["SQL", "Python", "EDA"],
      image: "/projects/customer-churn.jpg",
      github: "https://github.com/AbhinavShandilya13/bank-customer-churn-analysis",
      demo: "",
      features: [
        "Detailed Behavioral Analysis of churn drivers",
        "Financial impact assessment ($155M at risk)",
        "In-depth Python Exploratory Data Analysis (EDA)",
        "Actionable customer retention recommendations"
      ]
    },
    {
      slug: "pricing-data-validation",
      title: "Airbnb Data Validation",
      desc: "SQL-based validation of 3,000+ Airbnb listings to identify pricing inconsistencies, structural anomalies, and data quality issues.",
      detailedDesc: "This project validates and analyzes the 2016 Airbnb Listings dataset from Kaggle to ensure database accuracy and reliable downstream analytics. It features roughly 3,000 listings with pricing, bedroom count, and location data.\n\nThe analysis heavily utilizes SQL to perform structural data validation checks. The goal was to pinpoint pricing outliers, inconsistent bedroom classifications, and structural anomalies that could severely impact business reporting and price optimization models.",
      tags: ["PostgreSQL", "Data Cleaning", "Data Validation"],
      image: "/projects/airbnb-validation.jpg",
      github: "https://github.com/AbhinavShandilya13/airbnb-data-validation-sql",
      demo: "",
      features: [
        "Extensive SQL-based data validation checks",
        "Identification of pricing outliers",
        "Inconsistent bedroom classification detection",
        "Aggregation of prices across zip codes"
      ]
    }
  ],
  experience: [
    {
      role: "Assistant System Engineer",
      company: "Tata Consultancy Services (TCS)",
      duration: "Mar 2026 – Present",
      location: "Trivandrum, Kerala",
      description: [
        "Processed and structured incoming IoT sensor telemetry into a centralized database for downstream analysis and real-time visualization.",
        "Designed and implemented a secure physical asset management platform using a Cloud-to-Edge REST-MQTT hybrid architecture, enabling real-time monitoring and automated control of industrial assets.",
        "Deployed backend services on AWS EC2 and integrated AWS IoT Core with Mutual TLS authentication to ensure encrypted, secure device-to-cloud communication.",
        "Developed firmware for ESP32 microcontrollers in C++ using I2C and PWM protocols for sensor interfacing and actuator control at the edge layer.",
        "Collaborated in a cross-functional team setting, contributing across hardware integration, cloud deployment, and data modeling in an offshore delivery model."
      ]
    },
    {
      role: "Research Intern",
      company: "Central Building Research Institute (CSIR-CBRI)",
      duration: "Aug 2024 – Feb 2025",
      description: [
        "Performed data validation, cleaning, and reporting using Python and Excel.",
        "Automated preprocessing workflows and investigated reporting inconsistencies.",
        "Prepared decision-ready datasets and collaborated with research teams."
      ]
    }
  ],
  articles: [
    {
      title: "Why nobody pipes an API straight into a production table",
      summary: "Exploring the API → staging table → production table pattern and why building a buffer is essential for data pipeline reliability.",
      link: "https://substack.com/@tangent01/note/c-290643591?r=5e268g&utm_source=notes-share-action&utm_medium=web",
      platform: "Substack",
      date: "July 8, 2026"
    }
  ]
};
