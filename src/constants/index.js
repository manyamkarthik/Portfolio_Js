import {
  mobile,
  backend,
  creator,
  web,
  python,
  temporal,
  langchain,
  langfuse,
  docker,
  kubernetes,
  git,
  langgraph,
  reactjs,
  rag,
  cloud,
  postgresql,
  neo4j,
  meta,
  starbucks,
  tesla,
  shopify,
  ssc,
  scriptchain,
  texastech,
  infosys,
  tripai,
  resumechecker,
  vetapp,
  langgraphbot,
  cinemate,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI/ML Expert",
    icon: web,
  },
  {
    title: "Full Stack Dev",
    icon: mobile,
  },
  {
    title: "Deep Learning",
    icon: backend,
  },
  {
    title: "Innovation",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Temporal",
    icon: temporal,
  },
  {
    name: "LangChain",
    icon: langchain,
  },
  {
    name: "Langfuse",
    icon: langfuse,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Kubernetes",
    icon: kubernetes,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "LangGraph",
    icon: langgraph,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "RAG",
    icon: rag,
  },
  {
    name: "Cloud",
    icon: cloud,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Neo4j",
    icon: neo4j,
  },
];

const experiences = [
  {
    title: "AI Engineer",
    company_name: "SS&C Intralinks",
    icon: ssc,
    iconBg: "#000697",
    date: "July 2025 - Present",
    points: [
      "Created Agent-Lume, an internal conversational chatbot for prompt refinement using GPT-OSS:20B and Qwen models with Lang Graph and LangChain frameworks",
      "Developed MCP servers for Zendesk integration to streamline internal ticketing systems and workflow automation",
      "Built chat widget with Lang Graph orchestration for seamless message handling and intelligent conversation flow",
      "Implemented Temporal framework for asynchronous task processing to eliminate user waiting times and improve system responsiveness",
      "Designed RAG-based tool selection system with 4 MCP servers and dynamic session management based on user queries",
      "Architected PostgreSQL-based memory storage system for answer retrieval and context management in LLM interactions",
      "Applied advanced context engineering techniques to optimize prompt performance and enhance AI response quality",
    ],
  },
  {
    title: "AI/ML Engineer",
    company_name: "Scriptchain Health Inc.",
    icon: scriptchain,
    iconBg: "#0077B6",
    date: "February 2025 - June 2025",
    points: [
      "Designed and implemented RAG system with Neo4j vector database for efficient medical document retrieval and semantic search",
      "Integrated Gemini model for fast retrieval and accurate medical information extraction from healthcare documents",
      "Developed personalized diet control system UI with patient-specific recommendations using React.js and RAG application",
      "Built scalable React.js frontend application integrating with RAG backend for real-time medical data retrieval and analysis",
      "Created dynamic UI components for patient-specific healthcare recommendations and dietary management workflows",
    ],
  },
  {
    title: "Master of Science in Computer Science",
    company_name: "Texas Tech University",
    icon: texastech,
    iconBg: "#CC0000",
    date: "January 2023 - January 2025",
    points: [
      "Served as Research Assistant for 1 year, developing AI solutions for professors using LangChain framework for academic workflows",
      "Implemented Reinforcement Learning techniques for automated code generation and plagiarism detection workflow systems",
      "Applied fine-tuning methodologies using LoRA and QLoRA techniques to enhance model performance and efficiency",
      "Specialized in Artificial Intelligence, Machine Learning, and Data Science with advanced coursework in Deep Learning and NLP",
      "Conducted research in cutting-edge AI applications, focusing on code generation and academic integrity solutions",
    ],
  },
  {
    title: "Machine Learning Engineer",
    company_name: "Infosys Technologies",
    icon: infosys,
    iconBg: "#003A5D",
    date: "August 2021 - December 2022",
    points: [
      "Worked on NBC Universal projects, performing movie data classification, regression, and comprehensive data analysis",
      "Developed and implemented data ingestion techniques for processing large-scale media and entertainment datasets",
      "Built machine learning models for content categorization and predictive analytics on movie datasets",
      "Created data pipelines for efficient data collection, transformation, and storage from multiple sources",
      "Conducted exploratory data analysis and feature engineering to improve model accuracy and performance",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Karthik's Agent-Lume chatbot with Lang Graph and Temporal framework revolutionized our internal prompt refinement process. The RAG-based MCP server integration and PostgreSQL memory system significantly enhanced our workflow efficiency.",
    name: "Kishore",
    designation: "Sr Director, SS&C Intralinks",
    company: "SS&C Intralinks",
    companyLogo: ssc,
  },
  {
    testimonial:
      "Karthik's Neo4j vector database RAG system with Gemini model transformed our medical document retrieval. The personalized diet control system UI he built is now essential for our patient care workflow.",
    name: "Moh Noori",
    designation: "CEO of ScriptChain",
    company: "Scriptchain Health",
    companyLogo: scriptchain,
  },
  {
    testimonial:
      "Karthik's machine learning models for NBC movie data classification and regression significantly improved our recommendation system. His data ingestion techniques and analytical approach were outstanding.",
    name: "Avinash",
    designation: "Senior Manager, Infosys",
    company: "Infosys",
    companyLogo: infosys,
  },
];

const projects = [
  {
    name: "TripAI",
    description:
      "An AI-powered travel app that recommends personalized trip itineraries, helping users plan their perfect vacation based on preferences and interests using advanced AI models.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "ai",
        color: "green-text-gradient",
      },
      {
        name: "gemini",
        color: "pink-text-gradient",
      },
    ],
    image: tripai,
    live_link: "https://manyam-ai-planner.netlify.app/",
  },
  {
    name: "Resume Checker",
    description:
      "An AI-powered resume analysis tool that helps job seekers optimize their resumes by providing intelligent feedback, ATS compatibility checks, and improvement suggestions.",
    tags: [
      {
        name: "streamlit",
        color: "blue-text-gradient",
      },
      {
        name: "ai",
        color: "green-text-gradient",
      },
      {
        name: "nlp",
        color: "pink-text-gradient",
      },
    ],
    image: resumechecker,
    live_link: "https://manyam-resume-check.streamlit.app/",
  },
  {
    name: "Veterinary Practice App",
    description:
      "A comprehensive veterinary practice management application designed to help veterinarians manage patient records, appointments, and medical histories efficiently.",
    tags: [
      {
        name: "streamlit",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "healthcare",
        color: "pink-text-gradient",
      },
    ],
    image: vetapp,
    live_link: "https://manyam-suribabu-vet.streamlit.app/",
  },
  {
    name: "LangGraph Chatbot",
    description:
      "An intelligent conversational AI chatbot built with LangGraph for advanced workflow orchestration, featuring dynamic conversation flows and context management.",
    tags: [
      {
        name: "langgraph",
        color: "blue-text-gradient",
      },
      {
        name: "langchain",
        color: "green-text-gradient",
      },
      {
        name: "streamlit",
        color: "pink-text-gradient",
      },
    ],
    image: langgraphbot,
    live_link: "https://langgraph-chat-bot.streamlit.app/",
  },
  {
    name: "CineMate",
    description:
      "A sleek movie discovery app built using the TMDB API to explore trending movies and TV shows with detailed information, ratings, and recommendations.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "vite",
        color: "pink-text-gradient",
      },
    ],
    image: cinemate,
    live_link: "https://cinemate-manyam.netlify.app/",
  },
];

export { services, technologies, experiences, testimonials, projects };
