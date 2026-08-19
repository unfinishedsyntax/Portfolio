export const profile = {
  name: "Ashutosh Kumar",
  title: "Data Scientist",
  positioning: "AI/ML | Data Analytics | Financial Risk Analytics",
  statement:
    "Turning data into meaningful insights, intelligent models, and business impact.",
  description:
    "Data Scientist with hands-on experience in credit and financial risk analytics, predictive modeling, data quality, and BI dashboarding.",
  location: "India",
  email: "mailtooashu321@gmail.com",
  phone: "+91 75419 09870",
  github: "https://github.com/unfinishedsyntax",
  linkedin: "https://www.linkedin.com/in/ashutosh-kumar-2112003yyrywe4/",
  resume: "/Ashutosh-Kumar-Resume.pdf",
};

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export const heroWidgets = [
  "100K+ Records",
  "94.4% Recall",
  "20K Loans",
  "RAG Pipeline",
  "Power BI",
  "Python",
];

export const aboutStats = [
  { value: 5, suffix: "K+", label: "Financial records analyzed" },
  { value: 20, suffix: "K", label: "Loans analyzed" },
  { value: 50, suffix: "K+", label: "Transactions used in fraud modeling" },
  { value: 5, suffix: "+", label: "Major data/AI projects" },
];

export type SkillGroup =
  | "Programming & SQL"
  | "Data Visualization"
  | "Machine Learning"
  | "Risk Modeling"
  | "Data Engineering / Quality"
  | "Generative AI"
  | "Cloud / Tools";

export const skillGroups: SkillGroup[] = [
  "Programming & SQL",
  "Data Visualization",
  "Machine Learning",
  "Risk Modeling",
  "Data Engineering / Quality",
  "Generative AI",
  "Cloud / Tools",
];

export const skills: { name: string; group: SkillGroup; note: string }[] = [
  { name: "Python", group: "Programming & SQL", note: "Primary language for modeling and automation" },
  { name: "SQL", group: "Programming & SQL", note: "Querying and shaping financial datasets" },
  { name: "Pandas", group: "Programming & SQL", note: "Data wrangling and feature prep" },
  { name: "NumPy", group: "Programming & SQL", note: "Numerical computation" },
  { name: "Power BI", group: "Data Visualization", note: "KPI dashboards for business teams" },
  { name: "Tableau", group: "Data Visualization", note: "Interactive reporting" },
  { name: "Excel", group: "Data Visualization", note: "Formula-driven KPI dashboards" },
  { name: "Streamlit", group: "Data Visualization", note: "Lightweight analytical apps" },
  { name: "Scikit-learn", group: "Machine Learning", note: "Classification and model evaluation" },
  { name: "TensorFlow", group: "Machine Learning", note: "Deep learning models" },
  { name: "Machine Learning", group: "Machine Learning", note: "End-to-end supervised modeling" },
  { name: "Deep Learning", group: "Machine Learning", note: "Neural network architectures" },
  { name: "Classification", group: "Machine Learning", note: "Imbalanced classification workflows" },
  { name: "Predictive Modeling", group: "Risk Modeling", note: "Loan forecasting models" },
  { name: "Fraud Detection", group: "Risk Modeling", note: "Gradient boosting on transactions" },
  { name: "Credit Risk Scoring", group: "Risk Modeling", note: "Default probability estimation" },
  { name: "Time Series", group: "Risk Modeling", note: "Forecasting financial series" },
  { name: "LSTM", group: "Risk Modeling", note: "Sequence models" },
  { name: "ARIMA", group: "Risk Modeling", note: "Classical forecasting" },
  { name: "Feature Engineering", group: "Data Engineering / Quality", note: "Signal creation from raw data" },
  { name: "Data Cleaning", group: "Data Engineering / Quality", note: "Validation and standardisation" },
  { name: "Data Quality Auditing", group: "Data Engineering / Quality", note: "Composite quality scoring" },
  { name: "Geospatial Analytics", group: "Data Engineering / Quality", note: "Region-level analysis" },
  { name: "Customer Analytics", group: "Data Engineering / Quality", note: "Segmentation and behaviour" },
  { name: "RAG", group: "Generative AI", note: "Retrieval augmented pipelines" },
  { name: "Generative AI", group: "Generative AI", note: "LLM-driven automation" },
  { name: "AWS", group: "Cloud / Tools", note: "Cloud workloads" },
];

export type Project = {
  title: string;
  tech: string[];
  description: string;
  problem: string;
  approach: string;
  result: string;
  metrics?: { value: string; label: string }[];
  visual: "fraud" | "risk" | "chatbot" | "pipeline" | "sector";
  featured?: boolean;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Credit Card Fraud Detection Model",
    tech: ["Python", "Scikit-learn", "SMOTE", "Gradient Boosting"],
    description:
      "Built a fraud classifier on 50K+ transactions using Gradient Boosting, achieving 94.4% recall, 88.6% precision, and ROC-AUC of 0.999. Addressed class imbalance using custom SMOTE without train/test leakage.",
    problem:
      "Fraudulent transactions are extremely rare, so naive models miss them while class balancing often leaks information across the train/test split.",
    approach:
      "Gradient Boosting classifier on 50K+ transactions with a custom SMOTE strategy applied without train/test leakage.",
    result: "94.4% recall, 88.6% precision and ROC-AUC of 0.999.",
    metrics: [
      { value: "94.4%", label: "Recall" },
      { value: "88.6%", label: "Precision" },
      { value: "0.999", label: "ROC-AUC" },
      { value: "50K+", label: "Transactions" },
    ],
    visual: "fraud",
    featured: true,
  },
  {
    title: "Credit Risk Scoring & Portfolio Dashboard",
    tech: ["SQL", "Python", "Excel"],
    description:
      "Built a default-probability model on a 20,000-loan portfolio and an Excel dashboard with formula-driven KPIs and charts segmenting risk by grade, region, and vintage.",
    problem:
      "Portfolio risk needed to be quantified and communicated to stakeholders without a heavyweight BI stack.",
    approach:
      "Default-probability modeling on a 20,000-loan portfolio, paired with a formula-driven Excel dashboard.",
    result: "Risk segmented by grade, region and vintage in a single KPI dashboard.",
    metrics: [{ value: "20K", label: "Loans" }],
    visual: "risk",
  },
  {
    title: "Loan Chatbot — Rule-Based + LLM",
    tech: ["Python", "RAG", "LLMs"],
    description:
      "Built an automated loan assistant with RAG-based LLM functionality, PDF generation, credit scoring logic, and customer onboarding flow.",
    problem: "Loan onboarding and document handling required repetitive manual effort.",
    approach:
      "Rule-based flows combined with a RAG-based LLM, credit scoring logic and automated PDF generation.",
    result: "An automated assistant covering onboarding through document output.",
    visual: "chatbot",
  },
  {
    title: "Data Quality Audit Pipeline",
    tech: ["Python", "SQL"],
    description:
      "Built an automated pipeline profiling completeness, uniqueness, validity, and consistency across 8K records; produced a composite data quality score and flagged issues for remediation.",
    problem: "Data issues were discovered late, downstream of analysis.",
    approach:
      "Automated profiling of completeness, uniqueness, validity and consistency across 8K records.",
    result: "A composite data quality score with flagged issues for remediation.",
    metrics: [{ value: "8K", label: "Records profiled" }],
    visual: "pipeline",
  },
  {
    title: "Financial Sector Data Analysis",
    tech: ["Python", "SQL"],
    description:
      "Analyzed Credit-Deposit Ratio, NPAs, and Gross Value Added across Indian economic sectors from raw financial data.",
    problem: "Raw sectoral financial data was not comparable across Indian economic sectors.",
    approach: "Processed raw data into Credit-Deposit Ratio, NPA and Gross Value Added views.",
    result: "Sector-level comparison of Indian financial and economic indicators.",
    visual: "sector",
  },
];

export type Repo = { name: string; language?: string; tags: string[]; priority: number };

export const repos: Repo[] = [
  { name: "Samvaadai", tags: ["AI", "Generative AI"], priority: 1 },
  { name: "Marketing-Campaign-Performance-Analysis-using-AI", tags: ["AI", "Analytics"], priority: 1 },
  { name: "Stock-Price-Prediction", language: "Python", tags: ["Machine Learning", "Time Series"], priority: 1 },
  { name: "Customer-segmentation", language: "Python", tags: ["Machine Learning", "Analytics"], priority: 1 },
  { name: "Predicting-GDP-per-capita-using-Health-and-employment-indicator", language: "Python", tags: ["Data Science", "Regression"], priority: 1 },
  { name: "Power_BI_projects", tags: ["Power BI", "Business Intelligence"], priority: 2 },
  { name: "Walmart_DashBoard", tags: ["Power BI", "Dashboard"], priority: 2 },
  { name: "SQL_Project", language: "SQL", tags: ["SQL"], priority: 2 },
  { name: "Spotify_DB", language: "SQL", tags: ["SQL", "Database"], priority: 2 },
  { name: "complaints-analysis", tags: ["Data Analytics"], priority: 2 },
  { name: "Analysis_on_Indian_states", tags: ["Data Analytics", "Geospatial"], priority: 2 },
  { name: "UBER-FINAL", tags: ["Data Analytics"], priority: 3 },
  { name: "EY-Techathon", tags: ["Hackathon"], priority: 3 },
  { name: "Algorithm-Analyser", tags: ["Algorithms"], priority: 4 },
  { name: "important", tags: ["Misc"], priority: 4 },
  { name: "Tic-Tac-Toe-Game", tags: ["Game"], priority: 5 },
];

export const experience = [
  {
    role: "Data Scientist",
    company: "Bajaj Finance",
    period: "Feb 2025 – Apr 2025",
    tech: ["Python", "Power BI", "Tableau", "RAG"],
    points: [
      "Collected, cleaned, and analyzed financial datasets of 100K+ records, increasing analysis efficiency by 20%.",
      "Built predictive models for loan forecasting, improving campaign ROI by 12%.",
      "Designed and deployed a RAG pipeline to automate reporting, reducing manual work by 30%.",
      "Created KPI dashboards in Power BI and Tableau, cutting reporting turnaround by 25%.",
      "Partnered with business teams to integrate customer segmentation models, improving campaign targeting.",
    ],
  },
  {
    role: "Analyst (Internship)",
    company: "Kolkata",
    period: "Aug 2025 – Oct 2025",
    tech: ["Python", "Power BI", "Excel", "SQL"],
    points: [
      "Performed customer segmentation analysis on hospital Health Card users using Python and Power BI, uncovering behavioral clusters that improved card renewal rates by 20%.",
      "Led revenue analysis of health card operations and delivered interactive Power BI dashboards.",
      "Streamlined data management workflows with cleaning scripts and validation checks, improving data accuracy and retrieval time by 30%.",
      "Built automated analytics reports integrating Excel, Python, and Power BI, reducing manual reporting time by 40%.",
    ],
  },
];

export const education = {
  degree: "B.Tech — Computer Science & Engineering",
  school: "Maulana Abul Kalam Azad University of Technology, West Bengal",
  year: "2025",
  cgpa: "7.8",
  coursework: [
    "Database Management Systems",
    "Data Structures & Algorithms",
    "Operating Systems",
  ],
};

export const certifications = [
  { name: "Data Analyst", issuer: "Udemy" },
  { name: "Generative AI", issuer: "Udemy" },
];

export const impactMetrics = [
  { value: 20, suffix: "%", label: "Analysis efficiency improvement", context: "Bajaj Finance — 100K+ record financial datasets" },
  { value: 12, suffix: "%", label: "Campaign ROI improvement", context: "Bajaj Finance — loan forecasting models" },
  { value: 30, suffix: "%", label: "Manual reporting reduction", context: "Bajaj Finance — RAG reporting pipeline" },
  { value: 25, suffix: "%", label: "Reporting turnaround reduction", context: "Bajaj Finance — Power BI & Tableau KPI dashboards" },
  { value: 20, suffix: "%", label: "Health-card renewal improvement", context: "Internship — customer segmentation analysis" },
  { value: 40, suffix: "%", label: "Manual analytics reporting reduction", context: "Internship — automated Excel/Python/Power BI reports" },
];
