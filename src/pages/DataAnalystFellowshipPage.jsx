import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import {
  ArrowRight, Award, BookOpen, Briefcase, Calendar, Check, CheckCircle2,
  Loader2, Mail, Rocket, ShieldCheck, Tag, Target, User, Users, X
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { FELLOWSHIP_OFFER_TEMPLATES } from "../components/dashboard/fellowshipOfferTemplates";

// ── DATA ANALYST ASSET PACK ──────────────────────────────────────────
import daSalesOverviewCard from "../Assets/data_analyst_pack/hero/sales-overview-card.svg";
import daTopInsightsCard from "../Assets/data_analyst_pack/hero/top-insights-card.svg";
import daCategoryShareCard from "../Assets/data_analyst_pack/hero/category-share-card.svg";

import daDataCollectionSvg from "../Assets/data_analyst_pack/learning/data-collection.svg";
import daDataCleaningSvg from "../Assets/data_analyst_pack/learning/data-cleaning.svg";
import daAnalysisSqlSvg from "../Assets/data_analyst_pack/learning/analysis-sql.svg";
import daVisualizationSvg from "../Assets/data_analyst_pack/learning/visualization.svg";
import daBusinessInsightsSvg from "../Assets/data_analyst_pack/learning/business-insights.svg";
import daCapstoneSvg from "../Assets/data_analyst_pack/learning/capstone.svg";

import daSqlSvg from "../Assets/data_analyst_pack/tools/sql.svg";
import daExcelSvg from "../Assets/data_analyst_pack/tools/excel.svg";
import daPowerBiSvg from "../Assets/data_analyst_pack/tools/power-bi.svg";
import daPythonSvg from "../Assets/data_analyst_pack/tools/python.svg";
import daTableauSvg from "../Assets/data_analyst_pack/tools/tableau.svg";
import daPandasSvg from "../Assets/data_analyst_pack/tools/pandas.svg";
import daNumpySvg from "../Assets/data_analyst_pack/tools/numpy.svg";
import daMatplotlibSvg from "../Assets/data_analyst_pack/tools/matplotlib.svg";
import daSeabornSvg from "../Assets/data_analyst_pack/tools/seaborn.svg";
import daGoogleSheetsSvg from "../Assets/data_analyst_pack/tools/google-sheets.svg";

import daWhyJoinSvg from "../Assets/data_analyst_pack/illustrations/why-join-data-analysis.svg";
import daDashboardCtaSvg from "../Assets/data_analyst_pack/illustrations/dashboard-cta.svg";

// ── DATA SCIENCE ASSET PACK ──────────────────────────────────────────
import dsModelPerformanceCard from "../Assets/data_science_pack/hero/model-performance-card.svg";
import dsConfusionMatrixCard from "../Assets/data_science_pack/hero/confusion-matrix-card.svg";
import dsTopFeaturesCard from "../Assets/data_science_pack/hero/top-features-card.svg";

import dsDataCollectionSvg from "../Assets/data_science_pack/learning/data-collection.svg";
import dsDataCleaningSvg from "../Assets/data_science_pack/learning/data-cleaning.svg";
import dsPythonSqlSvg from "../Assets/data_science_pack/learning/python-sql.svg";
import dsMachineLearningSvg from "../Assets/data_science_pack/learning/machine-learning.svg";
import dsDataVisualizationSvg from "../Assets/data_science_pack/learning/data-visualization.svg";
import dsCapstoneSvg from "../Assets/data_science_pack/learning/capstone-project.svg";

import dsSqlSvg from "../Assets/data_science_pack/tools/sql.svg";
import dsExcelSvg from "../Assets/data_science_pack/tools/excel.svg";
import dsPythonSvg from "../Assets/data_science_pack/tools/python.svg";
import dsPandasSvg from "../Assets/data_science_pack/tools/pandas.svg";
import dsNumpySvg from "../Assets/data_science_pack/tools/numpy.svg";
import dsScikitLearnSvg from "../Assets/data_science_pack/tools/scikit-learn.svg";
import dsMatplotlibSvg from "../Assets/data_science_pack/tools/matplotlib.svg";
import dsSeabornSvg from "../Assets/data_science_pack/tools/seaborn.svg";
import dsJupyterSvg from "../Assets/data_science_pack/tools/jupyter.svg";
import dsPowerBiSvg from "../Assets/data_science_pack/tools/power-bi.svg";

import dsWhyJoinSvg from "../Assets/data_science_pack/illustrations/why-join-data-science.svg";
import dsDashboardCtaSvg from "../Assets/data_science_pack/illustrations/data-science-cta-dashboard.svg";

// ── ARTIFICIAL INTELLIGENCE ASSET PACK ────────────────────────────────
import aiModelAccuracyCard from "../Assets/ai_pack/hero/model-accuracy-card.svg";
import aiPromptQualityCard from "../Assets/ai_pack/hero/prompt-quality-card.svg";
import aiAutomationTasksCard from "../Assets/ai_pack/hero/automation-tasks-card.svg";

import aiFoundationsSvg from "../Assets/ai_pack/learning/ai-foundations.svg";
import aiPromptEngineeringSvg from "../Assets/ai_pack/learning/prompt-engineering.svg";
import aiLlmApplicationsSvg from "../Assets/ai_pack/learning/llm-applications.svg";
import aiAgentsAutomationSvg from "../Assets/ai_pack/learning/ai-agents-automation.svg";
import aiModelEvaluationSvg from "../Assets/ai_pack/learning/model-evaluation.svg";
import aiCapstoneSvg from "../Assets/ai_pack/learning/capstone-project.svg";

import aiPythonSvg from "../Assets/ai_pack/tools/python.svg";
import aiPromptingSvg from "../Assets/ai_pack/tools/prompting.svg";
import aiLlmApisSvg from "../Assets/ai_pack/tools/llm-apis.svg";
import aiLangchainSvg from "../Assets/ai_pack/tools/langchain.svg";
import aiVectorDatabasesSvg from "../Assets/ai_pack/tools/vector-databases.svg";
import aiHuggingFaceSvg from "../Assets/ai_pack/tools/hugging-face.svg";
import aiPandasSvg from "../Assets/ai_pack/tools/pandas.svg";
import aiStreamlitSvg from "../Assets/ai_pack/tools/streamlit.svg";
import aiGithubSvg from "../Assets/ai_pack/tools/github.svg";
import aiApisSvg from "../Assets/ai_pack/tools/apis.svg";

import aiWhyJoinSvg from "../Assets/ai_pack/illustrations/why-join-ai-hologram.svg";
import aiDashboardCtaSvg from "../Assets/ai_pack/illustrations/ai-cta-dashboard.svg";

// ── UI/UX DESIGN ASSET PACK ──────────────────────────────────────────
import uiUserFlowCard from "../Assets/uiux_pack/hero/user-flow-card.svg";
import uiUsabilityScoreCard from "../Assets/uiux_pack/hero/usability-score-card.svg";
import uiDesignSystemCard from "../Assets/uiux_pack/hero/design-system-card.svg";

import uiUserResearchSvg from "../Assets/uiux_pack/learning/user-research.svg";
import uiWireframingSvg from "../Assets/uiux_pack/learning/wireframing.svg";
import uiDesignSvg from "../Assets/uiux_pack/learning/ui-design.svg";
import uiPrototypingSvg from "../Assets/uiux_pack/learning/prototyping.svg";
import uiDesignSystemsSvg from "../Assets/uiux_pack/learning/design-systems.svg";
import uiUxCaseStudySvg from "../Assets/uiux_pack/learning/ux-case-study.svg";

import uiFigmaSvg from "../Assets/uiux_pack/tools/figma.svg";
import uiFigJamSvg from "../Assets/uiux_pack/tools/figjam.svg";
import uiAdobeXdSvg from "../Assets/uiux_pack/tools/adobe-xd.svg";
import uiPhotoshopSvg from "../Assets/uiux_pack/tools/photoshop.svg";
import uiIllustratorSvg from "../Assets/uiux_pack/tools/illustrator.svg";
import uiMiroSvg from "../Assets/uiux_pack/tools/miro.svg";
import uiNotionSvg from "../Assets/uiux_pack/tools/notion.svg";
import uiMazeSvg from "../Assets/uiux_pack/tools/maze.svg";
import uiWebflowSvg from "../Assets/uiux_pack/tools/webflow.svg";
import uiGoogleFormsSvg from "../Assets/uiux_pack/tools/google-forms.svg";

import uiWhyJoinSvg from "../Assets/uiux_pack/illustrations/why-join-uiux.svg";
import uiDashboardCtaSvg from "../Assets/uiux_pack/illustrations/uiux-cta-dashboard.svg";

// ── APP DEVELOPER ASSET PACK ──────────────────────────────────────────
import adProjectProgressCard from "../Assets/app_dev_pack/hero/project-progress-card.svg";
import adAppsBuiltCard from "../Assets/app_dev_pack/hero/apps-built-card.svg";
import adTopSkillsGainedCard from "../Assets/app_dev_pack/hero/top-skills-gained-card.svg";

import adMobileAppDevSvg from "../Assets/app_dev_pack/learning/mobile-app-development.svg";
import adUiUxSvg from "../Assets/app_dev_pack/learning/uiux-design.svg";
import adBackendApisSvg from "../Assets/app_dev_pack/learning/backend-apis.svg";
import adDatabaseCloudSvg from "../Assets/app_dev_pack/learning/database-cloud.svg";
import adTestingDebuggingSvg from "../Assets/app_dev_pack/learning/testing-debugging.svg";
import adCapstoneSvg from "../Assets/app_dev_pack/learning/capstone-project.svg";

import adReactNativeSvg from "../Assets/app_dev_pack/tools/react-native.svg";
import adFlutterSvg from "../Assets/app_dev_pack/tools/flutter.svg";
import adJavaScriptSvg from "../Assets/app_dev_pack/tools/javascript.svg";
import adTypeScriptSvg from "../Assets/app_dev_pack/tools/typescript.svg";
import adNodeJsSvg from "../Assets/app_dev_pack/tools/nodejs.svg";
import adFirebaseSvg from "../Assets/app_dev_pack/tools/firebase.svg";
import adMongoDbSvg from "../Assets/app_dev_pack/tools/mongodb.svg";
import adExpressJsSvg from "../Assets/app_dev_pack/tools/expressjs.svg";
import adGitGithubSvg from "../Assets/app_dev_pack/tools/git-github.svg";
import adPostmanSvg from "../Assets/app_dev_pack/tools/postman.svg";

import adWhyJoinSvg from "../Assets/app_dev_pack/illustrations/why-join-app-developer.svg";
import adDashboardCtaSvg from "../Assets/app_dev_pack/illustrations/app-developer-cta.svg";

// ── FULL STACK DEVELOPER ASSET PACK ──────────────────────────────────
import fsProjectProgressCard from "../Assets/full_stack_pack/hero/project-progress-card.svg";
import fsSkillsGraphCard from "../Assets/full_stack_pack/hero/skills-graph-card.svg";
import fsTechnologiesUsedCard from "../Assets/full_stack_pack/hero/technologies-used-card.svg";

import fsFrontendDevSvg from "../Assets/full_stack_pack/learning/frontend-development.svg";
import fsBackendDevSvg from "../Assets/full_stack_pack/learning/backend-development.svg";
import fsDatabaseManagementSvg from "../Assets/full_stack_pack/learning/database-management.svg";
import fsApiIntegrationSvg from "../Assets/full_stack_pack/learning/api-integration.svg";
import fsDevOpsDeploymentSvg from "../Assets/full_stack_pack/learning/devops-deployment.svg";
import fsCapstoneSvg from "../Assets/full_stack_pack/learning/capstone-project.svg";

import fsHtml5Svg from "../Assets/full_stack_pack/tools/html5.svg";
import fsCss3Svg from "../Assets/full_stack_pack/tools/css3.svg";
import fsJavaScriptSvg from "../Assets/full_stack_pack/tools/javascript.svg";
import fsReactSvg from "../Assets/full_stack_pack/tools/react.svg";
import fsNextJsSvg from "../Assets/full_stack_pack/tools/nextjs.svg";
import fsNodeJsSvg from "../Assets/full_stack_pack/tools/nodejs.svg";
import fsExpressJsSvg from "../Assets/full_stack_pack/tools/expressjs.svg";
import fsMongoDbSvg from "../Assets/full_stack_pack/tools/mongodb.svg";
import fsSqlSvg from "../Assets/full_stack_pack/tools/sql.svg";
import fsGitSvg from "../Assets/full_stack_pack/tools/git.svg";
import fsGitHubSvg from "../Assets/full_stack_pack/tools/github.svg";
import fsDockerSvg from "../Assets/full_stack_pack/tools/docker.svg";
import fsAwsSvg from "../Assets/full_stack_pack/tools/aws.svg";
import fsFirebaseSvg from "../Assets/full_stack_pack/tools/firebase.svg";
import fsPostmanSvg from "../Assets/full_stack_pack/tools/postman.svg";

import fsWhyJoinSvg from "../Assets/full_stack_pack/illustrations/why-join-full-stack.svg";
import fsDashboardCtaSvg from "../Assets/full_stack_pack/illustrations/full-stack-cta.svg";
import ctaDotPatternSvg from "../Assets/uiux_pack/backgrounds/cta-dot-pattern.svg";

// ── ORIGINAL HERO BACKGROUND IMAGES ──────────────────────────────────
import dataAnalystHeroBg from "../Assets/DataAnalyst/DA1.jpg";
// import dataAnalystCombinedSvg from "../Assets/DataAnalyst/combined.svg";
import dataAnalystCombinedSvg from "../Assets/DataAnalyst/combined.png";
import dataScienceHeroBg from "../Assets/DataAnalyst/DS1.png";
import artificialIntelligenceHeroBg from "../Assets/DataAnalyst/AI1.png";
import uiuxDesignHeroBg from "../Assets/DataAnalyst/UI1.jpg";
import fullStackDevelopmentHeroBg from "../Assets/DataAnalyst/FSD1.png";
import appDevelopmentHeroBg from "../Assets/DataAnalyst/AD1.png";

const fellowshipTracksConfig = {
  "data-analyst": {
    name: "Data Analyst",
    titleFirstPart: "Data Analyst",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: false,
    heroBg: dataAnalystHeroBg,
    tagline: "Learn • Build • Analyse • Present • Get Recognized",
    description: "A 3-month hands-on fellowship for students to transform data into insights and real impact.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "10+", label: "Tools & Skills", icon: Target },
      { value: "Fellowship", label: "Certificate", icon: Award },
    ],
    heroCards: [
      { src: daSalesOverviewCard, alt: "Sales Overview widget", width: "w-[180px] sm:w-[200px]" },
      { src: daTopInsightsCard, alt: "Top Insights widget", width: "w-[270px] sm:w-[180px]" },
      { src: daCategoryShareCard, alt: "Category Share widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "Data Collection", subtitle: "Work with real datasets", icon: daDataCollectionSvg },
      { title: "Data Cleaning", subtitle: "Transform & prepare data", icon: daDataCleaningSvg },
      { title: "Analysis & SQL", subtitle: "Write queries & extract insights", icon: daAnalysisSqlSvg },
      { title: "Visualization", subtitle: "Create dashboards that tell stories", icon: daVisualizationSvg },
      { title: "Business Insights", subtitle: "Translate data into decisions", icon: daBusinessInsightsSvg },
      { title: "Capstone Project", subtitle: "Build & present your final project", icon: daCapstoneSvg },
    ],
    tools: [
      { name: "SQL", icon: daSqlSvg },
      { name: "Excel", icon: daExcelSvg },
      { name: "Power BI", icon: daPowerBiSvg },
      { name: "Python", icon: daPythonSvg },
      { name: "Tableau", icon: daTableauSvg },
      { name: "Pandas", icon: daPandasSvg },
      { name: "Numpy", icon: daNumpySvg },
      { name: "Matplotlib", icon: daMatplotlibSvg },
      { name: "Seaborn", icon: daSeabornSvg },
      { name: "Google Sheets", icon: daGoogleSheetsSvg },
    ],
    whatYouGet: [
      "Industry-Ready Skill Development",
      "Real-World Projects",
      "Mentor Feedback & Guidance",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "Project Showcase on CareerSense",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build a strong foundation in data analysis",
      "Work on practical, real-world projects",
      "Build your portfolio with proof of work",
      "Get recognized with CareerSense Fellow Badge",
      "Stand out in your placements & resumes",
    ],
    whyJoinIllustration: daWhyJoinSvg,
    whoItsFor: [
      { title: "University Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Aspiring Analysts", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Career Changers", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Curious About Data", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Start Your",
    ctaHighlight: "Data Journey",
    ctaSubtitle: "3 months. Real projects. Real learning. Real you.",
    ctaButtonText: "Apply Now for Data Analyst Fellowship",
    ctaIllustration: daDashboardCtaSvg,
  },

  "data-science": {
    name: "Data Science",
    titleFirstPart: "Data Science",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: true,
    heroBg: dataScienceHeroBg,
    tagline: "Learn • Build • Model • Predict • Present • Get Recognized",
    description: "A 3-month hands-on fellowship for students to solve real-world problems and build data science projects with real impact.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "12+", label: "Tools & Skills", icon: Target },
    ],
    heroCards: [
      { src: dsModelPerformanceCard, alt: "Model Performance widget", width: "w-[180px] sm:w-[200px]" },
      { src: dsConfusionMatrixCard, alt: "Confusion Matrix widget", width: "w-[270px] sm:w-[180px]" },
      { src: dsTopFeaturesCard, alt: "Top Features widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "Data Collection", subtitle: "Gather data from multiple sources", icon: dsDataCollectionSvg },
      { title: "Data Cleaning", subtitle: "Clean, transform & prepare data", icon: dsDataCleaningSvg },
      { title: "Python & SQL", subtitle: "Program & query data efficiently", icon: dsPythonSqlSvg },
      { title: "Machine Learning", subtitle: "Build, train & evaluate ML models", icon: dsMachineLearningSvg },
      { title: "Data Visualization", subtitle: "Visualize insights that drive decisions", icon: dsDataVisualizationSvg },
      { title: "Capstone Project", subtitle: "Solve real-world problems end-to-end", icon: dsCapstoneSvg },
    ],
    tools: [
      { name: "SQL", icon: dsSqlSvg },
      { name: "Excel", icon: dsExcelSvg },
      { name: "Python", icon: dsPythonSvg },
      { name: "Pandas", icon: dsPandasSvg },
      { name: "NumPy", icon: dsNumpySvg },
      { name: "Scikit-learn", icon: dsScikitLearnSvg },
      { name: "Matplotlib", icon: dsMatplotlibSvg },
      { name: "Seaborn", icon: dsSeabornSvg },
      { name: "Jupyter", icon: dsJupyterSvg },
      { name: "Power BI", icon: dsPowerBiSvg },
    ],
    whatYouGet: [
      "Industry-Ready Skill Development",
      "Real-World Projects",
      "Mentor Feedback & Guidance",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "Project Showcase on CareerSense",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build a strong foundation in data science",
      "Work on practical, real-world projects",
      "Build your portfolio with proof of work",
      "Get recognized with CareerSense Fellow Badge",
      "Stand out in placements and resumes",
    ],
    whyJoinIllustration: dsWhyJoinSvg,
    whoItsFor: [
      { title: "University Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Aspiring Data Scientists", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Career Changers", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Curious About AI & Data", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Start Your",
    ctaHighlight: "Data Science",
    ctaSubtitle: "3 months. Real projects. Real learning. Real impact.",
    ctaButtonText: "Apply Now for Data Science Fellowship",
    ctaIllustration: dsDashboardCtaSvg,
  },

  "artificial-intelligence": {
    name: "Artificial Intelligence",
    titleFirstPart: "Artificial Intelligence",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: true,
    heroBg: artificialIntelligenceHeroBg,
    tagline: "Learn • Build • Automate • Deploy • Get Recognized",
    description: "A 3-month hands-on fellowship for students to master AI concepts, build intelligent solutions, and create real-world impact.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "10+", label: "Tools & Skills", icon: Target },
      { value: "Fellowship", label: "Certificate", icon: Award },
    ],
    heroCards: [
      { src: aiModelAccuracyCard, alt: "Model Accuracy widget", width: "w-[180px] sm:w-[200px]" },
      { src: aiPromptQualityCard, alt: "Prompt Quality widget", width: "w-[270px] sm:w-[180px]" },
      { src: aiAutomationTasksCard, alt: "Automation Tasks widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "AI Foundations", subtitle: "Understand core AI concepts, ML basics, and modern paradigms.", icon: aiFoundationsSvg },
      { title: "Prompt Engineering", subtitle: "Craft effective prompts and optimize outputs for real-world use.", icon: aiPromptEngineeringSvg },
      { title: "LLM Applications", subtitle: "Build powerful apps using LLMs for diverse domains.", icon: aiLlmApplicationsSvg },
      { title: "AI Agents & Automation", subtitle: "Design agents and automate workflows with real tools.", icon: aiAgentsAutomationSvg },
      { title: "Model Evaluation", subtitle: "Evaluate, compare, and improve models for better performance.", icon: aiModelEvaluationSvg },
      { title: "Capstone Project", subtitle: "Build and deploy an end-to-end AI project to solve real problems.", icon: aiCapstoneSvg },
    ],
    tools: [
      { name: "Python", icon: aiPythonSvg },
      { name: "Prompting", icon: aiPromptingSvg },
      { name: "LLM APIs", icon: aiLlmApisSvg },
      { name: "LangChain", icon: aiLangchainSvg },
      { name: "Vector Databases", icon: aiVectorDatabasesSvg },
      { name: "Hugging Face", icon: aiHuggingFaceSvg },
      { name: "Pandas", icon: aiPandasSvg },
      { name: "Streamlit", icon: aiStreamlitSvg },
      { name: "GitHub", icon: aiGithubSvg },
      { name: "APIs", icon: aiApisSvg },
    ],
    whatYouGet: [
      "Industry-Ready AI Skill Development",
      "Real-World Projects",
      "Mentor Feedback & Guidance",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "Project Showcase on CareerSense",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build a strong foundation in AI",
      "Work on practical, real-world projects",
      "Build your portfolio with proof of work",
      "Get recognized with a CareerSense Fellow Badge",
      "Stand out in placements & resumes",
    ],
    whyJoinIllustration: aiWhyJoinSvg,
    whoItsFor: [
      { title: "University Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Aspiring AI Builders", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Career Changers", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Curious About AI", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Start Your",
    ctaHighlight: "AI",
    ctaSubtitle: "3 months. Real projects. Real learning. Real you.",
    ctaButtonText: "Apply Now for AI Fellowship",
    ctaIllustration: aiDashboardCtaSvg,
  },

  "ui-ux-design": {
    name: "UI/UX Design",
    titleFirstPart: "UI/UX Design",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: true,
    heroBg: uiuxDesignHeroBg,
    tagline: "Research • Design • Prototype • Test • Get Recognized",
    description: "A 3-month hands-on fellowship for students to learn user-centered design, build product experiences, and create a strong portfolio.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "10+", label: "Tools & Skills", icon: Target },
      { value: "Fellowship", label: "Certificate", icon: Award },
    ],
    heroCards: [
      { src: uiUserFlowCard, alt: "User Flow widget", width: "w-[180px] sm:w-[200px]" },
      { src: uiUsabilityScoreCard, alt: "Usability Score widget", width: "w-[270px] sm:w-[180px]" },
      { src: uiDesignSystemCard, alt: "Design System widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "User Research", subtitle: "Understand users, goals & pain points", icon: uiUserResearchSvg },
      { title: "Wireframing", subtitle: "Sketch flows & low-fidelity ideas", icon: uiWireframingSvg },
      { title: "UI Design", subtitle: "Create polished and accessible screens", icon: uiDesignSvg },
      { title: "Prototyping", subtitle: "Build interactive product experiences", icon: uiPrototypingSvg },
      { title: "Design Systems", subtitle: "Create reusable components & consistency", icon: uiDesignSystemsSvg },
      { title: "UX Case Study", subtitle: "Present your final project professionally", icon: uiUxCaseStudySvg },
    ],
    tools: [
      { name: "Figma", icon: uiFigmaSvg },
      { name: "FigJam", icon: uiFigJamSvg },
      { name: "Adobe XD", icon: uiAdobeXdSvg },
      { name: "Photoshop", icon: uiPhotoshopSvg },
      { name: "Illustrator", icon: uiIllustratorSvg },
      { name: "Miro", icon: uiMiroSvg },
      { name: "Notion", icon: uiNotionSvg },
      { name: "Maze", icon: uiMazeSvg },
      { name: "Webflow", icon: uiWebflowSvg },
      { name: "Google Forms", icon: uiGoogleFormsSvg },
    ],
    whatYouGet: [
      "Industry-Ready Design Skills",
      "Real-World Projects",
      "Mentor Feedback & Guidance",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "Portfolio Showcase on CareerSense",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build a strong foundation in UI/UX design",
      "Work on practical, real-world projects",
      "Build your portfolio with proof of work",
      "Get recognized with CareerSense Fellow Badge",
      "Stand out in internships, placements & interviews",
    ],
    whyJoinIllustration: uiWhyJoinSvg,
    whoItsFor: [
      { title: "University Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Aspiring Designers", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Career Changers", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Curious About Product Design", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Start Your",
    ctaHighlight: "Design",
    ctaSubtitle: "3 months. Real projects. Real learning. Real portfolio.",
    ctaButtonText: "Apply Now for UI/UX Design Fellowship",
    ctaIllustration: uiDashboardCtaSvg,
  },

  "app-development": {
    name: "App Development",
    titleFirstPart: "App Developer",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: false,
    heroBg: appDevelopmentHeroBg,
    tagline: "Design • Build • Publish • Impact",
    description: "A 3-month immersive fellowship to help you go from learner to confident app developer. Build real-world apps and launch your career.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "10+", label: "Technologies & Tools", icon: Target },
      { value: "Fellowship", label: "Certificate", icon: Award },
    ],
    heroCards: [
      { src: adProjectProgressCard, alt: "Project Progress widget", width: "w-[180px] sm:w-[200px]" },
      { src: adAppsBuiltCard, alt: "Apps Built widget", width: "w-[270px] sm:w-[180px]" },
      { src: adTopSkillsGainedCard, alt: "Top Skills Gained widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "Mobile App Development", subtitle: "Build cross-platform apps with modern frameworks", icon: adMobileAppDevSvg },
      { title: "UI/UX Design", subtitle: "Design beautiful, user-friendly interfaces", icon: adUiUxSvg },
      { title: "Backend & APIs", subtitle: "Build and integrate robust APIs and backend services", icon: adBackendApisSvg },
      { title: "Database & Cloud", subtitle: "Work with databases and cloud platforms", icon: adDatabaseCloudSvg },
      { title: "Testing & Debugging", subtitle: "Test, debug and optimize your apps", icon: adTestingDebuggingSvg },
      { title: "Capstone Project", subtitle: "Build, publish & showcase your complete application", icon: adCapstoneSvg },
    ],
    tools: [
      { name: "React Native", icon: adReactNativeSvg },
      { name: "Flutter", icon: adFlutterSvg },
      { name: "JavaScript", icon: adJavaScriptSvg },
      { name: "TypeScript", icon: adTypeScriptSvg },
      { name: "Node.js", icon: adNodeJsSvg },
      { name: "Firebase", icon: adFirebaseSvg },
      { name: "MongoDB", icon: adMongoDbSvg },
      { name: "Express.js", icon: adExpressJsSvg },
      { name: "Git & GitHub", icon: adGitGithubSvg },
      { name: "Postman", icon: adPostmanSvg },
    ],
    whatYouGet: [
      "Industry-Ready App Development Skills",
      "Real-World Projects & Assignments",
      "Mentor Feedback & Code Reviews",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "GitHub Portfolio to Showcase Projects",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build real-world mobile applications",
      "Learn from industry experts & mentors",
      "Enhance problem-solving & coding skills",
      "Create a strong developer portfolio",
      "Stand out in placements & interviews",
    ],
    whyJoinIllustration: adWhyJoinSvg,
    whoItsFor: [
      { title: "Computer Science Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Aspiring App Developers", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Career Switchers", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Passionate About App Development", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Build Amazing Apps. Make an",
    ctaHighlight: "Impact.",
    ctaSubtitle: "Start your App Developer journey today!",
    ctaButtonText: "Apply Now for App Developer Fellowship",
    ctaIllustration: adDashboardCtaSvg,
  },

  "full-stack-development": {
    name: "Full Stack Development",
    titleFirstPart: "Full Stack Developer",
    titleHighlightPart: "Fellowship Program",
    highlightFirst: false,
    heroBg: fullStackDevelopmentHeroBg,
    tagline: "Design • Develop • Deploy • Scale • Succeed",
    description: "A 3-month immersive fellowship to help you build production-ready full stack applications and kickstart your developer career.",
    metrics: [
      { value: "3", label: "Months Duration", icon: Calendar },
      { value: "20+", label: "Real-World Projects", icon: Briefcase },
      { value: "10+", label: "Technologies & Tools", icon: Target },
      { value: "Fellowship", label: "Certificate", icon: Award },
    ],
    heroCards: [
      { src: fsProjectProgressCard, alt: "Project Progress widget", width: "w-[180px] sm:w-[200px]" },
      { src: fsSkillsGraphCard, alt: "Skills Graph widget", width: "w-[270px] sm:w-[180px]" },
      { src: fsTechnologiesUsedCard, alt: "Technologies Used widget", width: "w-[180px] sm:w-[200px]" },
    ],
    learnAndBuild: [
      { title: "Frontend Development", subtitle: "Build responsive UI with modern libraries", icon: fsFrontendDevSvg },
      { title: "Backend Development", subtitle: "Build robust APIs and server logic", icon: fsBackendDevSvg },
      { title: "Database Management", subtitle: "Work with SQL & NoSQL databases", icon: fsDatabaseManagementSvg },
      { title: "API Integration", subtitle: "Connect APIs and third-party services", icon: fsApiIntegrationSvg },
      { title: "DevOps & Deployment", subtitle: "Deploy applications to the cloud", icon: fsDevOpsDeploymentSvg },
      { title: "Capstone Project", subtitle: "Build & launch a full stack application", icon: fsCapstoneSvg },
    ],
    tools: [
      { name: "HTML", icon: fsHtml5Svg },
      { name: "CSS", icon: fsCss3Svg },
      { name: "JavaScript", icon: fsJavaScriptSvg },
      { name: "React", icon: fsReactSvg },
      { name: "Next.js", icon: fsNextJsSvg },
      { name: "Node.js", icon: fsNodeJsSvg },
      { name: "Express.js", icon: fsExpressJsSvg },
      { name: "MongoDB", icon: fsMongoDbSvg },
      { name: "SQL", icon: fsSqlSvg },
      { name: "Git", icon: fsGitSvg },
      { name: "GitHub", icon: fsGitHubSvg },
      { name: "Docker", icon: fsDockerSvg },
      { name: "AWS", icon: fsAwsSvg },
      { name: "Firebase", icon: fsFirebaseSvg },
      { name: "Postman", icon: fsPostmanSvg },
    ],
    whatYouGet: [
      "Industry-Ready Full Stack Skills",
      "Real-World Projects & Assignments",
      "Mentor Feedback & Code Reviews",
      "Fellowship Certificate",
      "Digital ID Card",
      "Joining Letter & Relieving Letter",
      "GitHub Portfolio to Showcase Projects",
    ],
    credentialStack: dataAnalystCombinedSvg,
    whyJoinPoints: [
      "Build end-to-end web applications",
      "Work on real-world industry projects",
      "Strengthen problem-solving skills",
      "Create a strong developer portfolio",
      "Stand out in placements & interviews",
    ],
    whyJoinIllustration: fsWhyJoinSvg,
    whoItsFor: [
      { title: "Computer Science Students", style: "bg-gradient-to-r from-[#eef2ff] to-[#e0e7ff] border-indigo-200/80 text-[#3730a3]" },
      { title: "Final Year Students", style: "bg-gradient-to-r from-[#fff1f2] to-[#ffe4e6] border-rose-200/80 text-[#9f1239]" },
      { title: "Aspiring Full Stack Developers", style: "bg-gradient-to-r from-[#ecfdf5] to-[#d1fae5] border-emerald-200/80 text-[#065f46]" },
      { title: "Career Switchers", style: "bg-gradient-to-r from-[#fffbeb] to-[#fef3c7] border-amber-200/80 text-[#92400e]" },
      { title: "Fresh Graduates", style: "bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-sky-200/80 text-[#075985]" },
      { title: "Anyone Passionate About Web Development", style: "bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-slate-200 text-[#334155]" },
    ],
    ctaTitle: "Build. Code. Deploy. Make an",
    ctaHighlight: "Impact.",
    ctaSubtitle: "Start your Full Stack Developer journey today!",
    ctaButtonText: "Apply Now for Full Stack Developer Fellowship",
    ctaIllustration: fsDashboardCtaSvg,
  },
};

const dataAnalystJobDescription = {
  responsibilities: [
    "Collect, clean, process, and analyze datasets to identify meaningful trends and business insights.",
    "Develop interactive dashboards, analytical reports, and data visualizations using Power BI, Tableau, or Microsoft Excel.",
    "Write SQL queries to extract, transform, and analyze information from databases.",
    "Perform exploratory data analysis (EDA) and basic statistical analysis.",
    "Use Python and relevant libraries for data manipulation, analysis, and visualization.",
    "Monitor key performance indicators (KPIs) and prepare performance reports.",
    "Analyze product usage, user engagement, and operational datasets to identify improvement opportunities.",
    "Collaborate on analytical projects and communicate findings through clear reports and visualizations.",
  ],
  requiredSkills: [
    "Bachelor's degree in Data Science, Computer Science, Information Technology, Statistics, Mathematics, Economics, Engineering, or a related discipline.",
    "Good understanding of data analytics fundamentals, data cleaning, and data visualization.",
    "Working knowledge of SQL and Microsoft Excel.",
    "Familiarity with Power BI, Tableau, or similar business intelligence tools.",
    "Basic knowledge of Python, particularly Pandas and NumPy.",
    "Understanding of statistical concepts and data interpretation.",
    "Strong analytical thinking, logical reasoning, and problem-solving abilities.",
    "Effective communication and presentation skills.",
  ],
  preferredQualifications: [
    "Academic or personal projects demonstrating practical data analytics skills.",
    "Familiarity with Python visualization libraries such as Matplotlib or Seaborn.",
    "Basic understanding of data modeling and relational databases.",
    "Knowledge of business intelligence, product analytics, or A/B testing.",
    "Relevant certifications in Data Analytics, SQL, Python, Power BI, or related technologies.",
  ],
  whoCanApply: [
    "Fresh graduates seeking to start their professional careers in Data Analytics.",
    "Candidates with 0-1 years of full-time professional experience.",
    "Individuals with relevant academic projects, certifications, or practical analytics knowledge.",
    "Candidates who demonstrate curiosity, analytical thinking, and a strong willingness to learn.",
  ],
  whyJoin: [
    "Opportunity to contribute to practical data analytics and business intelligence projects.",
    "Exposure to AI-driven platforms, product analytics, and emerging technologies.",
    "Opportunities to develop technical, analytical, and professional capabilities.",
    "Experience working on structured projects involving business challenges.",
    "Opportunity to build a portfolio of practical data analytics work.",
  ],
};

const fellowshipRoleDetails = {
  "data-science": {
    summary: "Work with real datasets to investigate business questions, build predictive models, and explain how well those models perform. Projects cover the workflow from data preparation through evaluation and presentation.",
    required: ["Basic Python and SQL for working with datasets.", "Understanding of descriptive statistics, data cleaning, and visualization.", "Familiarity with evaluating a model on held-out data."],
    preferred: ["Projects using Pandas, NumPy, or scikit-learn.", "Experience comparing models or presenting results in a notebook or dashboard."],
  },
  "artificial-intelligence": {
    summary: "Build and evaluate AI-powered applications and automations. Projects include designing prompts, connecting models to application data and APIs, and testing outputs against the intended use case.",
    required: ["Basic Python programming and familiarity with APIs.", "Understanding of prompts and common limitations of language model outputs.", "Ability to document tests and explain results clearly."],
    preferred: ["A project using an LLM API, retrieval, or workflow automation.", "Familiarity with Git, Streamlit, or vector databases."],
  },
  "ui-ux-design": {
    summary: "Turn user needs into usable product experiences. Projects span user research, journey mapping, wireframing, interactive prototyping, and iterating on feedback.",
    required: ["Understanding of user-centered design and basic visual hierarchy.", "Familiarity with creating wireframes or prototypes in Figma or a similar tool.", "Ability to explain design decisions and incorporate feedback."],
    preferred: ["A portfolio or case study showing the research and decisions behind a design.", "Experience with usability testing, accessibility, or component libraries."],
  },
  "app-development": {
    summary: "Build and test mobile applications that solve practical problems. Projects include implementing screens and navigation, connecting to backend services, and preparing an app for release.",
    required: ["Programming fundamentals and familiarity with a mobile development framework.", "Basic understanding of HTTP APIs and application state.", "Ability to use Git and troubleshoot app behavior."],
    preferred: ["A project built with React Native or Flutter.", "Experience with Firebase, device testing, or mobile releases."],
  },
  "full-stack-development": {
    summary: "Build web applications from the interface through the API and database. Projects cover implementing features across the stack, testing integrations, and deploying an application.",
    required: ["Foundations in HTML, CSS, and JavaScript.", "Basic understanding of HTTP, REST APIs, and databases.", "Ability to use Git and debug frontend or backend code."],
    preferred: ["A project using React or Next.js with a backend and database.", "Familiarity with automated testing, Docker, or cloud deployment."],
  },
};

export default function DataAnalystFellowshipPage() {
  const { programId = "data-analyst" } = useParams();
  return <FellowshipLandingPage key={programId} programId={programId} />;
}

function FellowshipLandingPage({ programId }) {
  const { user } = useUser();
  const { getToken } = useAuth();
  const track = fellowshipTracksConfig[programId] || fellowshipTracksConfig["data-analyst"];
  const [heroTheme, setHeroTheme] = useState("light");
  const jobDescriptionDialogRef = useRef(null);
  const [userPlan, setUserPlan] = useState("free");
  const [purchasedFellowships, setPurchasedFellowships] = useState([]);
  const [enrolledProgramId, setEnrolledProgramId] = useState(null);

  useEffect(() => {
    if (!user?.id) {
      setUserPlan("free");
      setPurchasedFellowships([]);
      setEnrolledProgramId(null);
      return;
    }

    const fetchStatus = async () => {
      try {
        const backendUrl =
          import.meta.env.VITE_API_URL ||
          import.meta.env.VITE_BACKEND_URL ||
          import.meta.env.VITE_API_BASE_URL ||
          "https://server.datasenseai.com";
        const [subRes, token] = await Promise.all([
          fetch(`${backendUrl}/careersense/subscription/status?clerkId=${user.id}`),
          getToken().catch(() => null),
        ]);
        const subData = await subRes.json();
        if (subData.success) {
          setUserPlan(subData.plan || "free");
          setPurchasedFellowships(subData.purchasedFellowships || []);
        }

        if (token) {
          const enrollRes = await fetch(
            `${backendUrl}/api/careersense/fellowship/my-enrollment`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          if (enrollRes.ok) {
            const enrollData = await enrollRes.json();
            setEnrolledProgramId(enrollData?.enrollment?.programId || null);
          }
        }
      } catch (err) {
        console.error("Error fetching fellowship status in Fellowship Page:", err);
      }
    };
    fetchStatus();
  }, [user?.id, programId, getToken]);

  const isPurchased =
    userPlan === "intern" &&
    (purchasedFellowships.includes(programId) || enrolledProgramId === programId);
  const isDataAnalystTrack = track === fellowshipTracksConfig["data-analyst"];
  const role = FELLOWSHIP_OFFER_TEMPLATES[programId] || FELLOWSHIP_OFFER_TEMPLATES["data-analyst"];
  const roleDetails = fellowshipRoleDetails[programId];
  const jobSections = isDataAnalystTrack ? [
    ["Key Responsibilities", dataAnalystJobDescription.responsibilities],
    ["Required Skills & Qualifications", dataAnalystJobDescription.requiredSkills],
    ["Preferred Qualifications", dataAnalystJobDescription.preferredQualifications],
    ["Who Can Apply?", dataAnalystJobDescription.whoCanApply],
    ["Why Join CareerSense?", dataAnalystJobDescription.whyJoin],
  ] : [
    ["Key Responsibilities", role.responsibilities],
    ["Required Skills & Qualifications", roleDetails.required],
    ["Preferred Qualifications", roleDetails.preferred],
    ["Tools & Technologies", track.tools.map(({ name }) => name)],
    ["Who Can Apply?", track.whoItsFor.map(({ title }) => title)],
    ["Why Join CareerSense?", track.whyJoinPoints],
  ];
  const secondaryCtaClass = "inline-flex min-h-[50px] items-center justify-center rounded-xl border border-blue-100 bg-white px-5 text-sm font-black text-[#111a35] shadow-[0_8px_18px_rgba(7,27,73,0.07)] transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1577EE] active:translate-y-0";

  // Dynamic CTAs
  const ctaLink = isPurchased
    ? `/dashboard?tab=Fellowship%20Program&fellowship=${programId}`
    : `/fellowships/${programId}/apply`;

  const heroCtaText = isPurchased ? "View Assignment" : "Apply Now";
  const bannerCtaText = isPurchased ? `Go to ${track.name} Workspace` : `Apply Now for ${track.name} Fellowship`;
  const stickyCtaText = isPurchased ? "View Assignment" : "Apply now";

  return (
    <main className="min-h-screen bg-[#f4f8ff] text-slate-900 font-sans">
      {/* Top Navbar */}
      <Navbar
        heroTheme={heroTheme}
        onToggleHeroTheme={() => setHeroTheme((t) => (t === "light" ? "dark" : "light"))}
      />

      {/* ── 1. HERO SECTION ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eaf2ff] via-[#f3f8ff] to-[#f4f8ff] pt-10 pb-16 lg:pt-14 lg:pb-24">
        {/* Background photo overlay preserving original hero bg image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-100 pointer-events-none mix-blend-multiply"
          style={{ backgroundImage: `url("${track.heroBg}")` }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:pl-12 relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">

            {/* Left Content Column */}
            <div>
              {/* Top Dual Badge */}
              <div className="inline-flex items-center rounded-full bg-white p-1 shadow-xs border border-blue-100/80 mb-6">
                <span className="rounded-full bg-[#071B49] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
                  3 MONTHS
                </span>
                <span className="rounded-full bg-[#d1f5ea] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-[#0abf9a] ml-1">
                  FELLOWSHIP PROGRAM
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black leading-[1.08] tracking-tight text-[#071B49]">
                {track.highlightFirst ? (
                  <>
                    <span className="bg-gradient-to-r from-[#0abf9a] to-[#1577EE] bg-clip-text text-transparent block sm:inline">
                      {track.titleFirstPart}
                    </span>{" "}
                    <span className="text-[#071B49]">{track.titleHighlightPart}</span>
                  </>
                ) : (
                  <>
                    {track.titleFirstPart}{" "}
                    <span className="bg-gradient-to-r from-[#0abf9a] to-[#1577EE] bg-clip-text text-transparent block sm:inline">
                      {track.titleHighlightPart}
                    </span>
                  </>
                )}
              </h1>

              {/* Sub-tagline */}
              <p className="mt-4 text-base sm:text-lg font-bold text-[#071B49] tracking-wide">
                {track.tagline}
              </p>

              {/* Subtitle */}
              <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
                {track.description}
              </p>

              {/* Compact program stats */}
              <div className="mt-8 grid max-w-2xl grid-cols-2 border-y border-slate-300/80 py-4 sm:grid-cols-4 sm:border-y-0 sm:py-0">
                {track.metrics.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="flex min-w-0 items-center gap-2.5 px-3 py-3 first:pl-0 even:border-l even:border-slate-300/80 sm:min-h-[76px] sm:border-l sm:border-slate-300/80 sm:px-4 sm:py-0 sm:first:border-l-0 sm:first:pl-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#1577EE]">
                        <Icon size={31} strokeWidth={1.9} />
                      </div>
                      <div className="min-w-0">
                        <div className={`whitespace-nowrap font-black leading-none text-[#1577EE] ${m.value === "Fellowship" ? "text-[15px] sm:text-base" : "text-xl sm:text-2xl"}`}>{m.value}</div>
                        <div className="mt-1 text-[10px] font-extrabold leading-[1.25] text-[#071B49] sm:text-[11px]">{m.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Program fee */}
              {/* <div className="mt-5 flex w-full max-w-[290px] items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-3 shadow-[0_6px_16px_rgba(5,150,105,0.07)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Tag size={20} strokeWidth={2.2} />
                </span>
                <span>
                  <span className="block text-[9px] font-black uppercase tracking-[0.18em] text-emerald-700 sm:text-[10px]">
                    {isPurchased ? "Status: Active Fellow" : "One-time program fee"}
                  </span>
                  <span className="mt-1 block text-xl font-black leading-none text-emerald-950">
                    {isPurchased ? "Enrolled" : "₹2,000"}
                  </span>
                </span>
              </div> */}

              {/* Action Buttons */}
              <div className="mt-5 grid max-w-[500px] gap-3 sm:grid-cols-2">
                <Link
                  to={ctaLink}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#12bdd0] via-[#18bfa6] to-[#2869ed] px-5 text-sm font-black text-white shadow-[0_9px_22px_rgba(37,105,237,0.18)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1577EE] active:translate-y-0"
                >
                  {heroCtaText} <ArrowRight size={16} />
                </Link>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls="job-description"
                  onClick={() => jobDescriptionDialogRef.current.showModal()}
                  className={secondaryCtaClass}
                >
                  Job Description
                </button>
              </div>
            </div>

            {/* Right Side Stacked Analytics Cards (Clean Non-Overlapping Layout) */}
            <div className="flex flex-col items-center lg:items-end justify-center gap-4 py-0">
              {track.heroCards.map((c, i) => (
                <div key={i} className={`${c.width} transition-transform duration-300 hover:scale-105`}>
                  <img
                    src={c.src}
                    alt={c.alt}
                    className="w-full h-auto drop-shadow-xl rounded-2xl"
                  />
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <dialog
        ref={jobDescriptionDialogRef}
        id="job-description"
        aria-labelledby="job-description-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-[1120px] max-h-none overflow-hidden rounded-2xl border border-blue-100 bg-white p-0 shadow-2xl backdrop:bg-[#071B49]/70"
      >
        <button
          type="button"
          autoFocus
          aria-label="Close job description"
          onClick={() => jobDescriptionDialogRef.current.close()}
          className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-[#071B49] text-white ring-1 ring-white/50 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67e8cf]"
        >
          <X size={22} aria-hidden="true" />
        </button>
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
          <div className="bg-[#071B49] px-6 py-9 pt-14 text-white sm:px-10 lg:px-14">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#67e8cf]">Job Description</p>
            <h2 id="job-description-title" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              {role.position} <span className="text-[#9dbcfb]">{isDataAnalystTrack ? "| Fresher (Entry Level)" : "| Fellowship"}</span>
            </h2>
            <Link
              to={ctaLink}
              onClick={() => jobDescriptionDialogRef.current.close()}
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-black text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67e8cf]"
            >
              {heroCtaText} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <dl className="mt-7 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Company", "CareerSense"],
                ...(isDataAnalystTrack ? [
                  ["Location", "Gurugram, Haryana, India (Remote)"],
                  ["Experience Required", "Freshers (0 Years)"],
                ] : []),
                ["Program Duration", isDataAnalystTrack ? "8 Weeks" : "3 Months"],
                ["Opportunity Type", isDataAnalystTrack ? "Data Analytics Fellowship" : `${track.name} Fellowship`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-bold text-blue-200">{label}</dt>
                  <dd className="mt-1 font-semibold text-white">{value}</dd>
                </div>
              ))}
              <div>
                <dt className="font-bold text-blue-200">Website</dt>
                <dd className="mt-1"><a className="font-semibold text-white underline decoration-[#67e8cf] underline-offset-4 hover:text-[#67e8cf]" href="https://careersenseai.com/" target="_blank" rel="noreferrer">careersenseai.com</a></dd>
              </div>
            </dl>
          </div>

          <div className="space-y-12 px-6 py-10 text-slate-600 sm:px-10 lg:px-14 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-2">
              <article>
                <h3 className="text-xl font-black text-[#071B49]">About CareerSense</h3>
                <div className="mt-4 space-y-4 leading-7">
                  <p>CareerSense is an AI-powered career-readiness platform designed to help students, graduates, and professionals make informed career decisions and build successful careers.</p>
                  <p>Our integrated platform combines AI-powered career assessments, ATS resume analysis, professional resume building, interview preparation, skill certifications, and personalized career development tools.</p>
                  <p>At CareerSense, we leverage technology, data, and artificial intelligence to make career preparation more accessible, measurable, and effective.</p>
                </div>
              </article>
              <article>
                <h3 className="text-xl font-black text-[#071B49]">About the Role</h3>
                {isDataAnalystTrack ? (
                  <div className="mt-4 space-y-4 leading-7">
                    <p>We are looking for motivated and detail-oriented fresh graduates to join our Data Analytics initiative at CareerSense.</p>
                    <p>This opportunity is ideal for individuals who are passionate about working with data, solving business problems, discovering meaningful insights, and building a career in Data Analytics.</p>
                    <p>Selected candidates will work on structured analytics projects involving datasets, analytical reports, interactive dashboards, business trends, and data-driven decision-making.</p>
                    <p>The role provides exposure to product analytics, business intelligence, user behavior analysis, and AI-powered technology solutions.</p>
                  </div>
                ) : (
                  <p className="mt-4 leading-7">{roleDetails.summary}</p>
                )}
              </article>
            </div>

            {jobSections.map(([title, items]) => (
              <article key={title}>
                <h3 className="text-xl font-black text-[#071B49]">{title}</h3>
                <ul className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 leading-7">
                      <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-[#0a9b80]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {isDataAnalystTrack ? (
              <div className="grid gap-8 border-t border-blue-100 pt-10 md:grid-cols-2">
                <article>
                  <h3 className="text-xl font-black text-[#071B49]">Program Details</h3>
                  <p className="mt-4 leading-7">This is an 8-week Data Analytics project-based development Fellowship program.</p>
                </article>
                <article>
                  <h3 className="text-xl font-black text-[#071B49]">Application Process</h3>
                  <div className="mt-4 space-y-3 leading-7">
                    <p>Interested candidates are invited to apply through LinkedIn or other job portals by submitting their updated resumes.</p>
                    <p>Candidates with relevant academic projects, technical certifications, and demonstrated analytical capabilities are encouraged to apply.</p>
                  </div>
                </article>
              </div>
            ) : (
              <div className="grid gap-8 border-t border-blue-100 pt-10 md:grid-cols-2">
                <article>
                  <h3 className="text-xl font-black text-[#071B49]">Program Details</h3>
                  <p className="mt-4 leading-7">This three-month fellowship includes hands-on projects and a capstone for the {track.name} track.</p>
                </article>
                <article>
                  <h3 className="text-xl font-black text-[#071B49]">Application Process</h3>
                  <p className="mt-4 leading-7">Use the button at the top of this job description to {isPurchased ? "open your fellowship workspace" : "start your fellowship application"}.</p>
                </article>
              </div>
            )}

            <p className="border-t border-blue-100 pt-8 text-center font-black text-[#071B49]">CareerSense <span className="text-[#1577EE]">| Empowering Careers Through AI and Innovation</span></p>
          </div>
        </div>
      </dialog>

      {/* ── 2. WHAT YOU'LL LEARN & BUILD ─────────────────────────────────── */}
      <section id="learn-build" className="py-16 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">

          {/* Section Divider Header */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-0.5 w-14 bg-[#1577EE]" />
            <h2 className="text-2xl sm:text-3xl font-black text-[#071B49] tracking-tight">
              What You’ll Learn & Build
            </h2>
            <div className="h-0.5 w-14 bg-[#1577EE]" />
          </div>

          {/* 6 Grid Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {track.learnAndBuild.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-center text-center rounded-2xl bg-white p-6 shadow-xs border border-blue-100/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl mb-4">
                  <img src={card.icon} alt={card.title} className="h-16 w-16 object-contain" />
                </div>
                <h3 className="text-sm font-black text-[#071B49] leading-snug">{card.title}</h3>
                <p className="mt-2 text-xs font-medium text-slate-500 leading-normal">{card.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TOOLS & WHAT YOU'LL GET (SIDE BY SIDE) ───────────────────── */}
      <section className="py-8 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] grid lg:grid-cols-2 gap-8">

          {/* Left Block: Tools You'll Work With */}
          <div className="rounded-3xl bg-[#eef5ff] p-6 sm:p-8 border border-blue-100/80 shadow-xs flex flex-col justify-between">
            <h2 className="text-center text-2xl font-black text-[#071B49] mb-8">
              Tools You’ll Work With
            </h2>

            {/* 10 Tools Grid (5x2) */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 sm:gap-4">
              {track.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-col items-center justify-center rounded-2xl bg-white p-4 shadow-2xs border border-slate-100 transition-all hover:scale-105"
                >
                  <img src={tool.icon} alt={tool.name} className="h-12 sm:h-14 w-12 sm:w-14 object-contain mb-2" />
                  <span className="text-xs font-bold text-[#071B49] text-center">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: What You'll Get */}
          <div className="rounded-3xl bg-[#eef5ff] p-6 sm:p-8 border border-blue-100/80 shadow-xs flex flex-col justify-between">
            <h2 className="text-center text-2xl font-black text-[#071B49] mb-8">
              What You’ll Get
            </h2>

            <div className="grid sm:grid-cols-[1.1fr_0.9fr] items-center gap-6">
              {/* Green Checkmarks List */}
              <div className="space-y-4">
                {track.whatYouGet.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0abf9a] text-white">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#071B49]">{point}</span>
                  </div>
                ))}
              </div>

              {/* Certificate & ID Stack Graphic */}
              <div className="relative z-0 flex justify-center hover:z-20">
                <img
                  src={track.credentialStack}
                  alt={`${track.name} Fellowship Certificate and ID Card`}
                  className="h-auto w-full max-w-[260px] cursor-zoom-in object-contain drop-shadow-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.55] hover:drop-shadow-2xl motion-reduce:transition-none motion-reduce:hover:scale-100"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 4. WHY JOIN & WHO IT'S FOR (SIDE BY SIDE) ───────────────────── */}
      <section className="py-8 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] grid lg:grid-cols-2 gap-8">

          {/* Left Block: Why Join? */}
          <div className="rounded-3xl bg-[#eef5ff] p-6 sm:p-8 border border-blue-100/80 shadow-xs flex flex-col justify-between">
            <h2 className="text-2xl font-black text-[#071B49] mb-8">
              Why Join?
            </h2>

            <div className="grid sm:grid-cols-[1.15fr_0.85fr] items-center gap-6">
              {/* Checkmark List */}
              <div className="space-y-4">
                {track.whyJoinPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0abf9a] text-white">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#071B49] leading-snug">{point}</span>
                  </div>
                ))}
              </div>

              {/* Why Join Illustration */}
              <div className="flex justify-center">
                <img
                  src={track.whyJoinIllustration}
                  alt={`Why Join ${track.name} illustration`}
                  className="w-full max-w-[240px] h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Block: Who It's For (Subtle Glassy Gradient Pills) */}
          <div className="rounded-3xl bg-[#eef5ff] p-6 sm:p-8 border border-blue-100/80 shadow-xs flex flex-col justify-between">
            <h2 className="text-center text-2xl font-black text-[#071B49] mb-8">
              Who It’s For
            </h2>

            {/* 6 Pill Cards with Custom Glassy Gradient BG */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {track.whoItsFor.map((item) => (
                <div
                  key={item.title}
                  className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 border shadow-2xs transition-all hover:scale-102 ${item.style}`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071B49] text-white shadow-xs">
                    <User size={16} />
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── 5. SLEEK COMPACT BOTTOM CALLOUT BANNER ────────────────────────── */}
      <section className="py-10 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#06172f] via-[#071B49] to-[#0a3766] px-8 py-6 text-white shadow-xl sm:px-10 lg:min-h-[300px]">

            {/* Background Dotted Patterns */}
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-cyan-400/20" />
            <img src={ctaDotPatternSvg} alt="" aria-hidden="true" className="pointer-events-none absolute -left-16 -top-14 w-[310px] opacity-35" />
            <img src={ctaDotPatternSvg} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 top-1/2 w-[340px] -translate-y-1/2 opacity-45" />

            <div className="relative z-10 grid items-center gap-4 lg:min-h-[252px] lg:grid-cols-[1.15fr_0.85fr]">

              {/* Left Callout Text */}
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                  {track.ctaTitle}{" "}
                  <span className="text-[#00c49f] underline decoration-cyan-400/40">
                    {track.ctaHighlight}
                  </span>{" "}
                  Today!
                </h2>
                <p className="mt-2 text-sm sm:text-base font-bold text-slate-200">
                  {track.ctaSubtitle}
                </p>

                <div className="mt-5">
                  <Link
                    to={ctaLink}
                    className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#12bdd0] via-[#18bfa6] to-[#2869ed] px-8 text-sm font-black text-white shadow-[0_12px_28px_rgba(37,105,237,0.24)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0"
                  >
                    {bannerCtaText} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Callout Dashboard CTA SVG (Sleek Compact Size) */}
              <div className="flex justify-center lg:-my-12 lg:justify-end">
                <img
                  src={track.ctaIllustration}
                  alt={`${track.name} CTA analytics preview`}
                  className="h-auto w-full max-w-[340px] object-contain drop-shadow-2xl lg:max-w-[390px]"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── 6. FEATURE SUB-FOOTER BAR ────────────────────────────────────── */}
      <section className="border-t border-blue-100 bg-white py-6 px-5 sm:px-8">
        <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-around gap-6 text-slate-700">

          <div className="flex items-center gap-2.5">
            <BookOpen size={24} className="text-[#1577EE]" />
            <span className="text-xs sm:text-sm font-extrabold text-[#071B49]">Learn by Doing</span>
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-2.5">
            <Briefcase size={24} className="text-[#1577EE]" />
            <span className="text-xs sm:text-sm font-extrabold text-[#071B49]">Build Portfolio</span>
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-2.5">
            <Users size={24} className="text-[#1577EE]" />
            <span className="text-xs sm:text-sm font-extrabold text-[#071B49]">Mentor Support</span>
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-2.5">
            <ShieldCheck size={24} className="text-[#1577EE]" />
            <span className="text-xs sm:text-sm font-extrabold text-[#071B49]">Industry Relevant</span>
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-2.5">
            <Target size={24} className="text-[#1577EE]" />
            <span className="text-xs sm:text-sm font-extrabold text-[#071B49]">Career Focused</span>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer heroTheme="light" />

      {/* Floating Bottom Apply Sticky Bar */}
      <aside aria-label={`${track.name} fellowship application`} className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-5 sm:pb-4">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-r from-[#071B49] via-[#0b376f] to-[#1577EE] px-4 py-3 text-white shadow-2xl sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-black sm:text-base">{isPurchased ? `${track.name} Active Fellowship` : `Start your ${track.name} Fellowship`}</p>
            {/* Original fee subtext preserved (commented out while cohort is full):
            <p className="mt-0.5 hidden text-[11px] font-semibold text-white/80 sm:block">{isPurchased ? "Access your projects & assignments" : "3 months · 20 projects · One-time fee ₹2,000"}</p>
            */}
            <p className="mt-0.5 hidden text-[11px] font-semibold text-white/80 sm:block">{isPurchased ? "Access your projects & assignments" : "3 months · 20 projects"}</p>
          </div>
          <Link to={ctaLink} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#12bdd0] via-[#18bfa6] to-[#2869ed] px-5 text-xs font-black text-white shadow-md transition duration-200 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-sm">
            {stickyCtaText} <ArrowRight size={16} />
          </Link>
        </div>
      </aside>
    </main>
  );
}
