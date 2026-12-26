interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    credentialId?: string;
    certNumber?: string;
    image: string;
    width: number;
    height: number;
    description: string;
    skills: string[];
    verifyUrl?: string;
    signatory?: string;
}

export const certificates: Certificate[] = [
    {
        id: "azure-ai",
        title: "Microsoft Certified: Azure AI Fundamentals",
        issuer: "Microsoft",
        date: "August 14, 2026",
        credentialId: "E271F90AD6EFEDEA",
        certNumber: "32B6BF-D8FC8Q",
        image: "/certificates/microsoft_azure_ai.png",
        width: 915,
        height: 611,
        description:
            "Demonstrated foundational knowledge of machine learning workloads, computer vision, natural language processing, conversational AI, and responsible generative AI architectures on Microsoft Azure.",
        skills: ["Azure AI", "Computer Vision", "NLP", "Azure ML Studio", "Responsible AI"],
        signatory: "Satya Narayana Nadella, CEO Microsoft",
    },
    {
        id: "ibm-python",
        title: "Python for Data Science, AI & Development",
        issuer: "IBM",
        date: "June 11, 2025",
        credentialId: "MN0BI8K17DK0",
        image: "/certificates/ibm_python_ai.png",
        width: 615,
        height: 475,
        description:
            "Authorized by IBM and offered through Coursera. Comprehensive mastery of core Python programming, NumPy arrays, Pandas dataframes, REST APIs, web scraping, and foundational AI pipelines.",
        skills: ["Python", "NumPy", "Pandas", "REST APIs", "Data Science", "AI Dev"],
        verifyUrl: "https://coursera.org/verify/MN0BI8K17DK0",
        signatory: "Joseph Santarcangelo, Senior Data Scientist IBM",
    },
    {
        id: "infosys-gesture",
        title: "Internship 6.0: GestureVolume (Contactless HCI)",
        issuer: "Infosys Springboard",
        date: "Conducted Oct–Dec 2025 · Issued Jan 27, 2026",
        image: "/certificates/infosys_springboard.png",
        width: 953,
        height: 641,
        description:
            "Certificate of Completion for mandatory assignment in Internship 6.0. Built a real-time contactless human-computer interaction system utilizing OpenCV, MediaPipe hand landmark tracking, and Pycaw audio control.",
        skills: ["OpenCV", "MediaPipe", "Pycaw", "HCI", "Gesture Recognition", "Python"],
        verifyUrl: "https://verify.onwingspan.com",
        signatory: "Satheesha B. Nanjappa, Senior VP & Head Education, Infosys Limited",
    },
];

export const purposes: Record<string, string> = {
    Python: "Model training and backend services",
    SQL: "Relational queries and analytics",
    LLMs: "Language and document understanding",
    "Agentic AI": "Multi-step assistant workflows",
    RAG: "Answers grounded in retrieved documents",
    "Computer Vision": "Gesture tracking and object detection",
    Git: "Version control",
    GitHub: "Code review and collaboration",
    MediaPipe: "Real-time hand landmarks",
    Matplotlib: "Exploratory data visualization",
    NumPy: "Numerical computing",
    LangChain: "Language model integrations",
    LangGraph: "Stateful agent workflows",
    TensorFlow: "Neural network training",
    "Hugging Face": "Pretrained models and datasets",
    PyTorch: "Neural network development",
    OpenCV: "Video processing",
    YOLO: "Real-time object detection",
    FastAPI: "Python web services",
    React: "Interactive interfaces",
    TypeScript: "Typed application development",
    PostgreSQL: "Relational storage",
    Supabase: "Authentication and row-level access control",
    Docker: "Containerized services",
    "REST APIs": "Service integration",
    OpenAI: "Language model APIs",
    Gemini: "AI assistant workflows",
    Tesseract: "Text extraction from soil reports",
    OCR: "Digitizing scanned documents",
    GIS: "Mapping farm boundaries",
    "Sentinel-2": "Monitoring vegetation health",
};
