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
    { title: "Data Analysis & Reporting", skills: ["SQL", "Power BI", "Tableau", "Streamlit", "Advanced Excel"], icon: "BarChart3" },
    { title: "Databases", skills: ["MySQL", "PostgreSQL", "Supabase", "NoSQL", "Joins", "Window Functions"], icon: "Database" },
    { title: "Programming & Scripting", skills: ["Python (Pandas, NumPy)", "PL/SQL", "C++ (Embedded)"], icon: "Code2" },
    { title: "AI & Machine Learning", skills: ["Generative AI", "Machine Learning", "Prompt Engineering", "LLM Applications"], icon: "Brain" },
    { title: "Data Engineering & Cloud", skills: ["Apache Airflow", "Docker", "AWS (EC2, IoT, S3)", "REST APIs", "MQTT Protocol"], icon: "Cloud" },
    { title: "Business Concepts", skills: ["Industrial Automation", "Asset Management", "Churn Analysis", "Decision Support"], icon: "ClipboardCheck" },
    { title: "IoT & Embedded Systems", skills: ["ESP32", "I2C/PWM Protocols", "Mutual TLS", "Edge Computing"], icon: "Cpu" }
  ],
  projects: [
    {
      slug: "nifty-it-equity-pipeline",
      title: "NIFTY IT Data Pipeline",
      desc: "Automated ETL pipeline processing daily financial data for 4 major NIFTY IT stocks via Apache Airflow and Supabase.",
      detailedDesc: "This project is an end-to-end automated Data Engineering pipeline that extracts, transforms, and visualizes financial data for top Indian IT companies. It fetches daily stock prices and fundamental metrics, performs data quality checks and imputations, calculates business metrics, and serves the results through a live interactive dashboard.",
      report: {
        desc: "The objective was to create a transparent, auditable Data Engineering pipeline extracting financial data for the top NIFTY IT companies. The pipeline handles API outages, market halts, and missing data through robust imputation rules, transforming raw daily metrics into analyzable business signals.",
        code: "Engineered robust Python extraction scripts connecting to financial APIs. Implemented idempotent SQL Upsert logic to handle overlapping extraction days without duplication. Orchestrated the entire workflow via Apache Airflow DAGs running in a Docker container to ensure nightly scheduled execution.",
        tech: ["Python", "Apache Airflow", "PostgreSQL (Supabase)", "Streamlit", "Pandas", "Docker"],
        result: "Successfully fully automated the daily ingestion and transformation of IT equity data. Achieved a fault-tolerant pipeline that identifies and flags data anomalies (>20% price swings) and serves a highly available, live interactive dashboard without manual intervention.",
        schemaImage: "",
        relationshipImage: ""
      },
      tags: ["Python", "Apache Airflow", "PostgreSQL", "Data Engineering"],
      categories: ["Data Engineering", "Python", "SQL"],
      image: "/projects/nifty-pipeline.png",
      github: "https://github.com/AbhinavShandilya13/Nifty-IT-Equity-Pipeline",
      demo: "",
      features: [
        "Automated Airflow DAGs for daily extraction",
        "Data quality checks and API failure imputation",
        "Supabase PostgreSQL storage with Upsert logic",
        "Streamlit interactive financial dashboard"
      ]
    },
    {
      slug: "business-performance-analytics",
      title: "APEX Business Analysis & Insights",
      desc: "Analyzed 108,000+ e-commerce records to uncover insights on sales trends, product performance, and loyalty programs using SQL and Power BI.",
      detailedDesc: "APEX is a fictional global e-commerce company that sells consumer electronics. This project uses a synthetic dataset containing over 108,000 records structured across multiple tables (Orders, Customers, Geo Lookup, Order Status).\n\nThe objective was to conduct initial data quality checks, clean the data using SQL, and synthesize the data to uncover actionable insights. The focus areas included Sales Trends Analysis (Revenue, AOV), Product Performance (concentration, returns), Loyalty Program Effectiveness, and Regional Comparisons.",
      report: {
        desc: "APEX is a global e-commerce company analyzing over 108,000 transactional records to uncover hidden insights. The goal was to establish data quality baselines, synthesize raw logs, and uncover drivers behind Sales Trends, Product Performance, and Loyalty Program effectiveness.",
        code: "Wrote extensive SQL scripts to perform initial data quality checks (handling duplicates and nulls). Engineered data standardization pipelines to join dimensional tables (Orders, Customers, Geography) into a denormalized analysis view.",
        tech: ["SQL", "Power BI", "DAX", "Data Modeling"],
        result: "Built an interactive Power BI dashboard that provided granular visibility into regional sales and product return behavior, enabling stakeholders to compare loyalty vs. non-loyalty spend dynamically.",
        schemaImage: "",
        relationshipImage: ""
      },
      tags: ["SQL", "Power BI", "DAX", "Data Cleaning"],
      categories: ["Data Analytics", "SQL"],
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
      report: {
        desc: "Focused on identifying underlying causes of employee turnover. Leveraged HR datasets containing demographic, role, and historical attrition attributes to model risk segments and support data-driven retention initiatives.",
        code: "Utilized Python (Pandas) for exploratory data analysis, data cleaning, and preprocessing. Transformed raw HR extracts into structured schemas optimized for BI ingestion.",
        tech: ["Python", "Pandas", "Tableau", "HR Analytics"],
        result: "Deployed a comprehensive Tableau dashboard providing real-time insights into attrition rates across departments and age groups, enabling HR stakeholders to monitor high-risk workforce segments.",
        schemaImage: "",
        relationshipImage: ""
      },
      tags: ["Python", "Tableau", "Automation"],
      categories: ["Data Analytics", "Python"],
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
      desc: "Investigated a 20.4% churn rate among 10,000 bank customers ($155M impact) to identify key drivers and provide actionable retention recommendations.",
      detailedDesc: "Addressing a critical business problem for a fictional bank experiencing a 20.4% customer churn rate. With an average customer balance of $76.5K, this attrition represents approximately $155 Million in withdrawn funds.\n\nBy analyzing a dataset of 10,000 customers, this project moves beyond raw numbers to understand the specific segments and behaviors driving churn. The final output provides the bank with a data-driven roadmap to improve customer retention strategies and protect its bottom line.",
      report: {
        desc: "Addressed a critical business crisis for a banking client experiencing a 20.4% churn rate among a 10,000-customer base. The objective was to diagnose churn drivers protecting roughly $155 Million in at-risk account balances.",
        code: "Conducted deep-dive Exploratory Data Analysis (EDA) using Python to segment users by balance tiers, product usage, and geographical location. Built predictive correlation matrices to isolate primary churn indicators.",
        tech: ["Python", "SQL", "Matplotlib", "Seaborn", "Data Segmentation"],
        result: "Delivered a data-driven retention roadmap, pinpointing exact customer profiles most likely to churn. Armed the business with actionable recommendations to stabilize the $155M risk.",
        schemaImage: "",
        relationshipImage: ""
      },
      tags: ["SQL", "Python", "EDA"],
      categories: ["Data Analytics", "Python", "SQL"],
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
      report: {
        desc: "Analyzed the 2016 Airbnb Listings dataset (3,000+ records) to enforce database accuracy and ensure reliable downstream analytics. The project focused on identifying data quality issues that could skew pricing optimization models.",
        code: "Developed rigorous SQL validation scripts to audit structural data integrity. Implemented rules to detect pricing outliers, flag inconsistent bedroom classifications, and aggregate prices across various zip codes for anomaly detection.",
        tech: ["PostgreSQL", "Data Validation", "Data Quality", "SQL Functions"],
        result: "Successfully pinpointed critical structural anomalies and pricing inconsistencies, ensuring that only high-quality, validated data proceeds to the business reporting layers.",
        schemaImage: "",
        relationshipImage: ""
      },
      tags: ["PostgreSQL", "Data Cleaning", "Data Validation"],
      categories: ["Data Engineering", "SQL"],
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
