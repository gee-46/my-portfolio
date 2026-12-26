const profile = {
  "projects": [
    {
      "title": "Production RAG AI Assistant",
      "category": "Retrieval / Backend",
      "summary": "Combines keyword and semantic search so readers can trace answers to specific passages.",
      "detail": "The assistant searches by both meaning and exact terms, then combines the rankings with reciprocal rank fusion. A background worker indexes uploads while the dashboard lets readers inspect the passages behind an answer.",
      "stack": [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector"
      ],
      "repo": "production-rag-ai-assistant"
    },
    {
      "title": "AeroSense",
      "category": "Audio / Deep learning",
      "summary": "Detects drone propeller faults from audio and highlights which frequencies influenced the prediction.",
      "detail": "AeroSense converts audio into log-mel spectrograms. A convolutional network classifies known faults while an autoencoder checks for unfamiliar sounds. Grad-CAM highlights the frequencies and moments that shaped a classification.",
      "stack": [
        "PyTorch",
        "FastAPI",
        "React",
        "TypeScript"
      ],
      "repo": "AeroSense"
    },
    {
      "title": "Disaster Vision QA System",
      "category": "Computer vision / VQA",
      "summary": "Pairs visual question answering with object detection so reviewers can check a response against the original scene.",
      "detail": "BLIP produces a short answer from the image and question. A separate YOLO detector labels objects in the same scene, so a reviewer can compare the answer with the marked-up image.",
      "stack": [
        "Python",
        "PyTorch",
        "BLIP",
        "VQA"
      ],
      "repo": "-Disaster-VQA-Response-System",
      "image": [
        "project1_disaster_vision_qa_1773483420174.png",
        "Emergency responders reviewing a satellite map"
      ]
    },
    {
      "title": "SlumSafe AI",
      "category": "GeoAI / InnovateX 4.0",
      "summary": "Turns anonymous incident reports into a neighbourhood heatmap and estimates risk from local indicators.",
      "detail": "A random forest estimates crime risk from local indicators. Residents can submit reports anonymously and explore incident clusters on a heatmap. The estimates are especially uncertain in areas with limited reporting.",
      "stack": [
        "Python",
        "Random Forest",
        "Folium",
        "Streamlit"
      ],
      "repo": "SlumSafe-AI",
      "demo": "https://slumsafe-ai.streamlit.app/",
      "image": [
        "project3_slumsafe_ai.jpg",
        "Geospatial risk map with density contours"
      ]
    },
    {
      "title": "DrishtiGuard",
      "category": "Assistive technology / IoT",
      "summary": "A smart blind stick prototype that pairs camera detections with obstacle sensors.",
      "detail": "The mobility system combines ultrasonic and infrared readings with object detection to flag obstacles. A companion dashboard displays GPS location and sensor updates for a guardian.",
      "stack": [
        "Python",
        "FastAPI",
        "YOLOv8",
        "GPS"
      ],
      "repo": "smart-blind-stick"
    },
    {
      "title": "HarborPulse",
      "category": "Scheduling / TechVerse",
      "summary": "Prioritise fishing vessels for unloading as dock conditions change.",
      "detail": "Our Neural Capitals team built a dock scheduling prototype for TechVerse. A priority score weighs factors such as waiting time and distance to help operators decide which boat to call in next.",
      "stack": [
        "Python",
        "Flask",
        "React",
        "Firebase"
      ],
      "repo": "NEURAL-CAPITALS-HarborPulse",
      "demo": "https://6a0002ed87eb2347c80b1c69--kaleidoscopic-baklava-7d51ef.netlify.app/"
    },
    {
      "title": "PPE Detection System",
      "category": "Computer vision / Safety",
      "summary": "Check helmets, gloves, boots and vests for each worker in a camera feed.",
      "detail": "SiteLens associates each detected item with a worker, then tracks workers across frames. Reviewers can inspect potential safety violations in photos, recorded video or a live stream.",
      "stack": [
        "YOLO",
        "Computer Vision",
        "PyTorch",
        "Deep Learning"
      ],
      "repo": "ppe-detection-system",
      "image": [
        "project2_ppe_detection.jpg",
        "Construction camera feeds with safety gear detections"
      ]
    },
    {
      "title": "RetailScope AI",
      "category": "Location intelligence / Retail",
      "summary": "Compare potential retail sites in Kolhapur and Belagavi against a store’s budget.",
      "detail": "The team’s model screens locations against operating and capital budgets. It then ranks eligible sites using weighted criteria so planners can see how each location compares with the alternatives.",
      "stack": [
        "Python",
        "FastAPI",
        "GIS",
        "TOPSIS"
      ],
      "repo": "team-Horcrux-"
    },
    {
      "title": "Gesture-Based Volume Control",
      "category": "HCI / Infosys Springboard",
      "summary": "Adjust speaker or microphone volume with a pinch in front of a webcam.",
      "detail": "GestureVolume tracks hand landmarks and maps the distance between thumb and index finger to Windows audio levels. A second mode uses finger counts for stepped adjustments.",
      "stack": [
        "OpenCV",
        "MediaPipe",
        "Python",
        "Pycaw"
      ],
      "repo": "gesture-volume-control",
      "image": [
        "project4_gesture_volume_1773483467511.png",
        "Hand landmarks displayed on a monitor"
      ]
    },
    {
      "title": "Privacy-Preserving AI Agent",
      "category": "Privacy / Classification",
      "summary": "Classify sensitive documents locally and explain the signals behind each label.",
      "detail": "This academic project combines text classification with explicit rules to recommend a sensitivity level. A separate policy engine handles access decisions independently of the model.",
      "stack": [
        "Python",
        "Streamlit",
        "TF-IDF",
        "SQLite"
      ],
      "repo": "secure-ai-agent"
    },
    {
      "title": "SentinelRL",
      "category": "AI security / Summer School",
      "summary": "Screen prompts for suspicious instructions before they reach an AI agent.",
      "detail": "I worked on the backend and machine learning for this team project. It combines rule checks and language model analysis to score incoming prompts and explain why a message was flagged.",
      "stack": [
        "Python",
        "FastAPI",
        "OpenAI"
      ]
    },
    {
      "title": "QuantumFlow",
      "category": "Simulation / Optimisation",
      "summary": "Simulate how green-light timings affect traffic across connected intersections.",
      "detail": "The simulator expresses timing choices as a binary optimisation problem. It compares quantum and classical approaches to allocating green time across a network of signals.",
      "stack": [
        "Python",
        "QUBO",
        "FastAPI",
        "React"
      ]
    }
  ],
  "experience": [
    {
      "organization": "Agamya Cyber Tech",
      "role": "AI Developer",
      "duration": "October 2026 – Present",
      "tags": [],
      "keyPoints": [],
      "text": "AI Developer at Agamya Cyber Tech."
    },
    {
      "organization": "Samruddhi Organics",
      "role": "AI Intern | Project Lead",
      "duration": "July 2026 – Present",
      "tags": [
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
        "REST APIs"
      ],
      "keyPoints": [
        "Building GIS-based farm mapping with GPS-assisted boundary surveying, interactive polygon editing, satellite basemaps, area/perimeter calculation and GeoJSON spatial data.",
        "Integrating Sentinel-2 satellite data for NDVI, vegetation health and crop-stress analysis.",
        "Integrating real-time weather intelligence including temperature, humidity, wind and rainfall using farm geolocation.",
        "Engineered a Python/Tesseract soil-report OCR pipeline to extract N, P, K, pH, EC, Organic Carbon and reported micronutrients from soil reports.",
        "Building an AI fertilizer recommendation engine that analyses nutrient deficiencies and generates fertilizer recommendations, dosage calculations, yield projections and ROI insights.",
        "Developing a Digital Twin representation of farm plots combining soil, environmental, crop and spatial information.",
        "Building account-specific farm analytics and dashboards backed by real user/plot data.",
        "Working with React, TypeScript, Python, FastAPI, Supabase/PostgreSQL, REST APIs, satellite/geospatial APIs and AI/ML components.",
        "Implementing authentication, Row Level Security, ownership-based data isolation and persistent backend services.",
        "Investigated authorized Karnataka cadastral/Bhu-Naksha integration and designed the system to support authorized cadastral data without relying on unofficial or fabricated parcel data."
      ],
      "text": "I lead development of NutriPalm AI. We bring satellite imagery, soil reports and weather into one map so farmers can spot crop stress and plan fertilizer use."
    },
    {
      "organization": "Sofzenix IT Solutions LLP",
      "role": "AI / Automation Intern",
      "duration": "July 2026 – Present",
      "tags": [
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
        "Git"
      ],
      "keyPoints": [
        "Contributing to AI-driven automation and enterprise software development using Python, FastAPI, REST APIs and modern AI tooling.",
        "Worked on SmartAI CRM, an AI-powered CRM platform involving AI assistant workflows, analytics, lead/contact management, sales processes, document management and workflow automation.",
        "Currently contributing to the Sofzenix eSign & Intelligent Document Automation Platform, an enterprise SaaS platform for document generation, approval, electronic signing, storage, auditing and analysis.",
        "Working across document intelligence capabilities including OCR/PDF extraction, document classification, key-value extraction, contract clause analysis, semantic search and AI assistants.",
        "Working with technologies including Python, FastAPI, LangChain, OpenAI/Gemini APIs, REST APIs, Git/GitHub and Docker.",
        "Applying modular architecture, API-driven development, workflow automation, separation of concerns and decoupled AI service design."
      ],
      "text": "I build AI workflows for SmartAI CRM and an e-signing platform, from reading scanned documents to finding clauses in contracts."
    },
    {
      "organization": "Cognifyz Technologies",
      "role": "Machine Learning Intern",
      "duration": "January 2026 – February 2026",
      "tags": [
        "Python",
        "Machine Learning",
        "Data Science",
        "Data Analysis",
        "Statistics"
      ],
      "keyPoints": [
        "Collected, cleaned and interpreted datasets.",
        "Assisted in developing and optimizing machine learning models.",
        "Applied statistical analysis and ML techniques to generate data-driven insights."
      ],
      "text": "I cleaned datasets, studied patterns with statistical methods and helped develop and tune machine learning models."
    },
    {
      "organization": "Infosys Springboard 6.0",
      "role": "Python Developer Intern",
      "duration": "October 2025 – February 2026",
      "tags": [
        "Python",
        "OpenCV",
        "MediaPipe",
        "Pycaw",
        "Kivy",
        "Buildozer"
      ],
      "keyPoints": [
        "Built a real-time hand gesture recognition pipeline using Python, OpenCV and MediaPipe.",
        "Implemented gesture-based volume control using hand landmarks, pinch detection and finger-count logic.",
        "Integrated Pycaw for system-level audio control.",
        "Refactored the solution for Android deployment using Kivy and Buildozer."
      ],
      "text": "I built GestureVolume, a contactless way to adjust the volume on a computer. A camera follows the distance between two fingers."
    }
  ],
  "achievements": [
    {
      "title": "InnovateX 4.0",
      "result": "4th place",
      "text": "I worked on the data pipeline and machine learning model for SlumSafe AI. Our team built the prototype in 24 hours at Presidency University, Bengaluru."
    },
    {
      "title": "TechVerse Hackathon",
      "result": "8th overall",
      "text": "We placed eighth overall at the 24-hour hackathon at Bearys Institute of Technology in Mangaluru."
    },
    {
      "title": "Economic Times AI Hackathon 2.0",
      "result": "Semi-finalist",
      "text": "I qualified for the second round of the online AI competition."
    },
    {
      "title": "SkilStation Summer School Hackathon",
      "result": "Best performance",
      "text": "I reached the final round and earned a Best Performance Certificate."
    },
    {
      "title": "Google Solution Challenge 2026",
      "result": "Team lead",
      "text": "I led the team that built SME Resilience Agent. It compares invoices with purchase orders to flag possible fraud for review.",
      "href": "https://github.com/gee-46/sme-resilience-agent"
    },
    {
      "title": "MITE · Department of MCA",
      "result": "Resource person",
      "text": "I co-taught a two-day workshop for the MCA department at Mangalore Institute of Technology & Engineering, covering generative AI, retrieval-augmented generation and AI agents."
    }
  ],
  "badges": [
    {
      "date": "August 14, 2026",
      "image": "/certificates/microsoft_azure_ai.png",
      "description": "Demonstrated foundational knowledge of machine learning workloads, computer vision, natural language processing, conversational AI, and responsible generative AI architectures on Microsoft Azure.",
      "skills": [
        "Azure AI",
        "Computer Vision",
        "NLP",
        "Azure ML Studio",
        "Responsible AI"
      ],
      "title": "Microsoft Certified: Azure AI Fundamentals",
      "issuer": "Microsoft"
    },
    {
      "date": "June 11, 2025",
      "image": "/certificates/ibm_python_ai.png",
      "description": "Authorized by IBM and offered through Coursera. Comprehensive mastery of core Python programming, NumPy arrays, Pandas dataframes, REST APIs, web scraping, and foundational AI pipelines.",
      "skills": [
        "Python",
        "NumPy",
        "Pandas",
        "REST APIs",
        "Data Science",
        "AI Dev"
      ],
      "title": "Python for Data Science, AI & Development",
      "issuer": "IBM",
      "verifyUrl": "https://coursera.org/verify/MN0BI8K17DK0"
    },
    {
      "date": "Conducted Oct–Dec 2025 · Issued Jan 27, 2026",
      "image": "/certificates/infosys_springboard.png",
      "description": "Certificate of Completion for mandatory assignment in Internship 6.0. Built a real-time contactless human-computer interaction system utilizing OpenCV, MediaPipe hand landmark tracking, and Pycaw audio control.",
      "skills": [
        "OpenCV",
        "MediaPipe",
        "Pycaw",
        "HCI",
        "Gesture Recognition",
        "Python"
      ],
      "title": "Internship 6.0: GestureVolume (Contactless HCI)",
      "issuer": "Infosys Springboard",
      "verifyUrl": "https://verify.onwingspan.com"
    }
  ],
  "purposes": {
    "Python": "Model training and backend services",
    "SQL": "Relational queries and analytics",
    "LLMs": "Language and document understanding",
    "Agentic AI": "Multi-step assistant workflows",
    "RAG": "Answers grounded in retrieved documents",
    "Computer Vision": "Gesture tracking and object detection",
    "Git": "Version control",
    "GitHub": "Code review and collaboration",
    "MediaPipe": "Real-time hand landmarks",
    "Matplotlib": "Exploratory data visualization",
    "NumPy": "Numerical computing",
    "LangChain": "Language model integrations",
    "LangGraph": "Stateful agent workflows",
    "TensorFlow": "Neural network training",
    "Hugging Face": "Pretrained models and datasets",
    "PyTorch": "Neural network development",
    "OpenCV": "Video processing",
    "YOLO": "Real-time object detection",
    "FastAPI": "Python web services",
    "React": "Interactive interfaces",
    "TypeScript": "Typed application development",
    "PostgreSQL": "Relational storage",
    "Supabase": "Authentication and row-level access control",
    "Docker": "Containerized services",
    "REST APIs": "Service integration",
    "OpenAI": "Language model APIs",
    "Gemini": "AI assistant workflows",
    "Tesseract": "Text extraction from soil reports",
    "OCR": "Digitizing scanned documents",
    "GIS": "Mapping farm boundaries",
    "Sentinel-2": "Monitoring vegetation health"
  }
};
