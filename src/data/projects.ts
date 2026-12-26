type Project = {
  category: string;
  title: string;
  summary: string;
  detail: string;
  stack: string[];
  repo?: string;
  demo?: string;
  image?: [file: string, alt: string];
};

export const projects: Project[] = [
  {
    title: "Production RAG AI Assistant",
    category: "Retrieval / Backend",
    summary: "Combines keyword and semantic search so readers can trace answers to specific passages.",
    detail: "The assistant searches by both meaning and exact terms, then combines the rankings with reciprocal rank fusion. A background worker indexes uploads while the dashboard lets readers inspect the passages behind an answer.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector"],
    repo: "production-rag-ai-assistant",
  },
  {
    title: "AeroSense",
    category: "Audio / Deep learning",
    summary: "Detects drone propeller faults from audio and highlights which frequencies influenced the prediction.",
    detail: "AeroSense converts audio into log-mel spectrograms. A convolutional network classifies known faults while an autoencoder checks for unfamiliar sounds. Grad-CAM highlights the frequencies and moments that shaped a classification.",
    stack: ["PyTorch", "FastAPI", "React", "TypeScript"],
    repo: "AeroSense",
  },
  {
    title: "Disaster Vision QA System",
    category: "Computer vision / VQA",
    summary: "Pairs visual question answering with object detection so reviewers can check a response against the original scene.",
    detail: "BLIP produces a short answer from the image and question. A separate YOLO detector labels objects in the same scene, so a reviewer can compare the answer with the marked-up image.",
    stack: ["Python", "PyTorch", "BLIP", "VQA"],
    repo: "-Disaster-VQA-Response-System",
    image: ["project1_disaster_vision_qa_1773483420174.png", "Emergency responders reviewing a satellite map"],
  },
  {
    title: "SlumSafe AI",
    category: "GeoAI / InnovateX 4.0",
    summary: "Turns anonymous incident reports into a neighbourhood heatmap and estimates risk from local indicators.",
    detail: "A random forest estimates crime risk from local indicators. Residents can submit reports anonymously and explore incident clusters on a heatmap. The estimates are especially uncertain in areas with limited reporting.",
    stack: ["Python", "Random Forest", "Folium", "Streamlit"],
    repo: "SlumSafe-AI",
    demo: "https://slumsafe-ai.streamlit.app/",
    image: ["project3_slumsafe_ai.jpg", "Geospatial risk map with density contours"],
  },
  {
    title: "DrishtiGuard",
    category: "Assistive technology / IoT",
    summary: "A smart blind stick prototype that pairs camera detections with obstacle sensors.",
    detail: "The mobility system combines ultrasonic and infrared readings with object detection to flag obstacles. A companion dashboard displays GPS location and sensor updates for a guardian.",
    stack: ["Python", "FastAPI", "YOLOv8", "GPS"],
    repo: "smart-blind-stick",
  },
  {
    title: "HarborPulse",
    category: "Scheduling / TechVerse",
    summary: "Prioritise fishing vessels for unloading as dock conditions change.",
    detail: "Our Neural Capitals team built a dock scheduling prototype for TechVerse. A priority score weighs factors such as waiting time and distance to help operators decide which boat to call in next.",
    stack: ["Python", "Flask", "React", "Firebase"],
    repo: "NEURAL-CAPITALS-HarborPulse",
    demo: "https://6a0002ed87eb2347c80b1c69--kaleidoscopic-baklava-7d51ef.netlify.app/",
  },
  {
    title: "PPE Detection System",
    category: "Computer vision / Safety",
    summary: "Check helmets, gloves, boots and vests for each worker in a camera feed.",
    detail: "SiteLens associates each detected item with a worker, then tracks workers across frames. Reviewers can inspect potential safety violations in photos, recorded video or a live stream.",
    stack: ["YOLO", "Computer Vision", "PyTorch", "Deep Learning"],
    repo: "ppe-detection-system",
    image: ["project2_ppe_detection.jpg", "Construction camera feeds with safety gear detections"],
  },
  {
    title: "RetailScope AI",
    category: "Location intelligence / Retail",
    summary: "Compare potential retail sites in Kolhapur and Belagavi against a store’s budget.",
    detail: "The team’s model screens locations against operating and capital budgets. It then ranks eligible sites using weighted criteria so planners can see how each location compares with the alternatives.",
    stack: ["Python", "FastAPI", "GIS", "TOPSIS"],
    repo: "team-Horcrux-",
  },
  {
    title: "Gesture-Based Volume Control",
    category: "HCI / Infosys Springboard",
    summary: "Adjust speaker or microphone volume with a pinch in front of a webcam.",
    detail: "GestureVolume tracks hand landmarks and maps the distance between thumb and index finger to Windows audio levels. A second mode uses finger counts for stepped adjustments.",
    stack: ["OpenCV", "MediaPipe", "Python", "Pycaw"],
    repo: "gesture-volume-control",
    image: ["project4_gesture_volume_1773483467511.png", "Hand landmarks displayed on a monitor"],
  },
  {
    title: "Privacy-Preserving AI Agent",
    category: "Privacy / Classification",
    summary: "Classify sensitive documents locally and explain the signals behind each label.",
    detail: "This academic project combines text classification with explicit rules to recommend a sensitivity level. A separate policy engine handles access decisions independently of the model.",
    stack: ["Python", "Streamlit", "TF-IDF", "SQLite"],
    repo: "secure-ai-agent",
  },
  {
    title: "SentinelRL",
    category: "AI security / Summer School",
    summary: "Screen prompts for suspicious instructions before they reach an AI agent.",
    detail: "I worked on the backend and machine learning for this team project. It combines rule checks and language model analysis to score incoming prompts and explain why a message was flagged.",
    stack: ["Python", "FastAPI", "OpenAI"],
  },
  {
    title: "QuantumFlow",
    category: "Simulation / Optimisation",
    summary: "Simulate how green-light timings affect traffic across connected intersections.",
    detail: "The simulator expresses timing choices as a binary optimisation problem. It compares quantum and classical approaches to allocating green time across a network of signals.",
    stack: ["Python", "QUBO", "FastAPI", "React"],
  },
];

export const projectCount = projects.length;
