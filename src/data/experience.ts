interface ExperienceItem {
    id: "agamya" | "samruddhi" | "sofzenix" | "cognifyz" | "infosys";
    organization: string;
    role: string;
    duration: string;
    isCurrent?: boolean;
    projectName?: string;
    projectSubtitle?: string;
    description: string;
    keyPoints: string[];
    tags: string[];
}

const EXPERIENCES: ExperienceItem[] = [
    {
        id: "infosys",
        organization: "Infosys Springboard 6.0",
        role: "Python Developer Intern",
        duration: "October 2025 – February 2026",
        description:
            "Worked on a real-time contactless Human–Computer Interaction system that enables system volume control using hand gestures.",
        keyPoints: [
            "Built a real-time hand gesture recognition pipeline using Python, OpenCV and MediaPipe.",
            "Implemented gesture-based volume control using hand landmarks, pinch detection and finger-count logic.",
            "Integrated Pycaw for system-level audio control.",
            "Refactored the solution for Android deployment using Kivy and Buildozer.",
        ],
        tags: ["Python", "OpenCV", "MediaPipe", "Pycaw", "Kivy", "Buildozer"],
    },
    {
        id: "cognifyz",
        organization: "Cognifyz Technologies",
        role: "Machine Learning Intern",
        duration: "January 2026 – February 2026",
        description:
            "Worked on real-world data analysis and machine learning tasks, focusing on transforming raw datasets into useful analytical insights.",
        keyPoints: [
            "Collected, cleaned and interpreted datasets.",
            "Assisted in developing and optimizing machine learning models.",
            "Applied statistical analysis and ML techniques to generate data-driven insights.",
        ],
        tags: ["Python", "Machine Learning", "Data Science", "Data Analysis", "Statistics"],
    },
    {
        id: "sofzenix",
        organization: "Sofzenix IT Solutions LLP",
        role: "AI / Automation Intern",
        duration: "July 2026 – Present",
        isCurrent: true,
        description:
            "Contributing to the development of AI-driven automation and enterprise software solutions across backend services, AI components, application architecture and workflow automation.",
        keyPoints: [
            "Contributing to AI-driven automation and enterprise software development using Python, FastAPI, REST APIs and modern AI tooling.",
            "Worked on SmartAI CRM, an AI-powered CRM platform involving AI assistant workflows, analytics, lead/contact management, sales processes, document management and workflow automation.",
            "Currently contributing to the Sofzenix eSign & Intelligent Document Automation Platform, an enterprise SaaS platform for document generation, approval, electronic signing, storage, auditing and analysis.",
            "Working across document intelligence capabilities including OCR/PDF extraction, document classification, key-value extraction, contract clause analysis, semantic search and AI assistants.",
            "Working with technologies including Python, FastAPI, LangChain, OpenAI/Gemini APIs, REST APIs, Git/GitHub and Docker.",
            "Applying modular architecture, API-driven development, workflow automation, separation of concerns and decoupled AI service design.",
        ],
        tags: [
            "AI / Automation",
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "LangChain",
            "OpenAI",
            "Gemini",
            "Docker",
            "REST APIs",
            "Git",
        ],
    },
    {
        id: "samruddhi",
        organization: "Samruddhi Organics",
        role: "AI Intern | Project Lead",
        duration: "July 2026 – Present",
        isCurrent: true,
        projectName: "NutriPalm AI",
        projectSubtitle: "Precision Agriculture & Farm Intelligence Platform",
        description:
            "Building NutriPalm AI, an end-to-end precision agriculture platform that combines AI, GIS, satellite intelligence, OCR, weather data and Digital Twin technology to help farmers monitor farms and make data-driven agricultural decisions.",
        keyPoints: [
            "Building GIS-based farm mapping with GPS-assisted boundary surveying, interactive polygon editing, satellite basemaps, area/perimeter calculation and GeoJSON spatial data.",
            "Integrating Sentinel-2 satellite data for NDVI, vegetation health and crop-stress analysis.",
            "Integrating real-time weather intelligence including temperature, humidity, wind and rainfall using farm geolocation.",
            "Engineered a Python/Tesseract soil-report OCR pipeline to extract N, P, K, pH, EC, Organic Carbon and reported micronutrients from soil reports.",
            "Building an AI fertilizer recommendation engine that analyses nutrient deficiencies and generates fertilizer recommendations, dosage calculations, yield projections and ROI insights.",
            "Developing a Digital Twin representation of farm plots combining soil, environmental, crop and spatial information.",
            "Building account-specific farm analytics and dashboards backed by real user/plot data.",
            "Working with React, TypeScript, Python, FastAPI, Supabase/PostgreSQL, REST APIs, satellite/geospatial APIs and AI/ML components.",
            "Implementing authentication, Row Level Security, ownership-based data isolation and persistent backend services.",
            "Investigated authorized Karnataka cadastral/Bhu-Naksha integration and designed the system to support authorized cadastral data without relying on unofficial or fabricated parcel data.",
        ],
        tags: [
            "AI/ML",
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "GIS",
            "Sentinel-2",
            "OCR",
            "Digital Twin",
            "REST APIs",
        ],
    },
    {
        id: "agamya",
        organization: "Agamya Cyber Tech",
        role: "AI Developer",
        duration: "October 2026 – Present",
        isCurrent: true,
        description: "AI Developer internship at Agamya Cyber Tech.",
        keyPoints: [],
        tags: [],
    },
];

export const roles = [...EXPERIENCES].reverse();

export const highlights = {
  agamya: { field: "Internship", text: "AI Developer at Agamya Cyber Tech." },
  samruddhi: {
    field: "Precision agriculture",
    text: "I lead development of NutriPalm AI. We bring satellite imagery, soil reports and weather into one map so farmers can spot crop stress and plan fertilizer use.",
  },
  sofzenix: {
    field: "Document intelligence",
    text: "I build AI workflows for SmartAI CRM and an e-signing platform, from reading scanned documents to finding clauses in contracts.",
  },
  cognifyz: {
    field: "Machine learning",
    text: "I cleaned datasets, studied patterns with statistical methods and helped develop and tune machine learning models.",
  },
  infosys: {
    field: "Computer vision",
    text: "I built GestureVolume, a contactless way to adjust the volume on a computer. A camera follows the distance between two fingers.",
  },
};
