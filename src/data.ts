export const profile = {
  name: "Raghul Deepan",
  email: "sragdep@gmail.com",
  phone: "+91 9842025492",
  location: "Chennai, India",
  github: "https://github.com/RD1445",
  linkedin: "https://linkedin.com/in/raghul-deepan-35b798300",
  resume: "/Raghul_Deepan_Resume.pdf",
  roles: ["AI Developer & Data Engineer"],
};

export const nav = ["Home", "About", "Education", "Experience", "Projects", "Skills", "Contact"];

export const stats = [
  { value: "2,200+", label: "document chunks embedded" },
  { value: "87,000+", label: "sensor records modelled" },
  { value: "Top 10", label: "of 400 hackathon teams" },
  { value: "97%", label: "CNN reported accuracy" },
];

export const skills = [
  { title: "Programming Languages", items: ["Python", "Java", "SQL", "Dart", "Verilog HDL", "HTML", "CSS"] },
  { title: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "CNN", "Reinforcement Learning", "Computer Vision", "Predictive Analytics", "Feature Engineering", "Model Evaluation", "Object Detection", "Image Classification", "Time-Series Analysis", "SHAP Explainability"] },
  { title: "Generative AI & Retrieval", items: ["RAG", "LLMs", "Semantic Search", "Embeddings", "Vector Similarity Search", "FAISS", "Prompt Engineering", "LangChain", "Sentence Transformers"] },
  { title: "Backend & Development", items: ["FastAPI", "REST API Development", "API Integration", "Flutter", "Supabase"] },
  { title: "Databases & Data Processing", items: ["SQL", "Supabase", "Structured Data Processing", "Data Integration", "Data Analysis", "Pandas", "NumPy"] },
  { title: "Frameworks & Libraries", items: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "Gymnasium", "FastAPI", "Flutter"] },
  { title: "Developer Tools & Platforms", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab", "MATLAB", "Intel Quartus Prime", "Cadence Virtuoso", "LTSpice"] },
];

export type Project = {
  id: string;
  title: string;
  tag: string;
  summary: string;
  problem: string;
  tech: string[];
  highlights: string[];
  image: { src: string; alt: string };
  context?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "smarta",
    title: "SMARTA",
    image: { src: "/img/projects/1smarta.webp", alt: "Maintenance documents and database sources connected to a retrieval network." },
    tag: "RAG-based maintenance assistant",
    context: "Visteon internship",
    featured: true,
    summary: "An AI-powered predictive maintenance and technical support platform that helps industrial equipment maintenance teams find answers fast.",
    problem: "Maintenance knowledge is scattered across SQL databases, Excel datasets and PDF manuals, making it slow to find the right information when equipment needs attention.",
    tech: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "RAG", "SQL", "Flutter"],
    highlights: [
      "Engineered a unified ingestion pipeline combining SQL databases, Excel datasets and PDF maintenance manuals.",
      "Embedded 2,200+ technical document chunks with all-MiniLM-L6-v2 (384-dimensional) for semantic, context-aware retrieval via FAISS.",
      "Implemented persistent vector indexing and document storage, removing repeated embedding generation on later runs.",
      "Built FastAPI services combining predictive models, document retrieval, maintenance recommendations and spare-parts inventory lookup, connected to a Flutter frontend.",
    ],
  },
  {
    id: "smarta-pm",
    title: "SMARTA_PM",
    image: { src: "/img/projects/2smartapm.webp", alt: "Predictive maintenance sensor signals and a feature importance chart." },
    tag: "Predictive maintenance platform",
    context: "Visteon internship",
    featured: true,
    summary: "The predictive maintenance engine behind SMARTA: machine failure prediction and failure-type classification from sensor data, with explainable outputs.",
    problem: "Maintenance teams need to anticipate failures, and to understand why a model flagged a machine, before they can trust and act on predictions.",
    tech: ["Python", "Scikit-learn", "Random Forest", "SHAP", "Pandas", "FastAPI"],
    highlights: [
      "Trained Random Forest models on 87,000+ sensor records with 21 engineered features.",
      "Covered both machine failure prediction and failure-type classification.",
      "Integrated SHAP to surface the sensor features driving each prediction, making results interpretable.",
      "Exposed the models through FastAPI alongside document retrieval and recommendations.",
    ],
  },
  {
    id: "vision",
    title: "CNN Image Classifier",
    image: { src: "/img/projects/3cnnimgclassif.webp", alt: "Layered neural network feature maps narrowing toward a classification output." },
    tag: "Deep learning",
    summary: "A deep learning image classifier with approximately 16 million trainable parameters, using convolutional, max-pooling and fully connected layers.",
    problem: "Accurately sorting images into many categories requires a network deep enough to learn rich visual features.",
    tech: ["TensorFlow", "Keras", "CNN"],
    highlights: [
      "Designed convolutional, max-pooling and fully connected dense layers.",
      "Implemented image preprocessing, training, validation and Softmax multi-class classification across 20 categories.",
      "Reached 97% reported accuracy on the current dataset evaluation.",
    ],
  },
  {
    id: "safety",
    title: "Safety System for Multi-Axle Vehicles",
    image: { src: "/img/projects/4safetysystem.webp", alt: "Multi-axle truck framed by a camera detection field." },
    tag: "Computer vision · Hackathon",
    summary: "A real-time vehicle detection system, contributing to TruckerMind, a camera and sensor-assisted safety system.",
    problem: "Blind spots on multi-axle vehicles cause accidents that better detection could help prevent.",
    tech: ["OpenCV", "SSD MobileNet"],
    highlights: [
      "Built real-time vehicle detection for identification and traffic monitoring using OpenCV and SSD MobileNet.",
      "Contributed to TruckerMind, designed to reduce blind-spot accidents in multi-axle vehicles.",
      "Ranked Top 10 out of 400 teams at an all-India hackathon.",
    ],
  },
  {
    id: "lander",
    title: "Lunar Lander RL Agent",
    image: { src: "/img/projects/5lunar-lander.webp", alt: "Lunar lander descending toward a marked landing surface." },
    tag: "Reinforcement learning",
    summary: "A reinforcement learning agent that learns to land autonomously through state-action-reward interaction.",
    problem: "Teaching an agent to control a lander without hand-written rules, purely from reward feedback.",
    tech: ["PyTorch", "Gymnasium"],
    highlights: [
      "Used the Gymnasium Lunar Lander environment for training.",
      "Implemented neural network components in PyTorch and experience replay with deque and namedtuple.",
      "Explored reward-based policy optimisation through iterative training.",
    ],
  },
];

export const experience = [
  {
    org: "Visteon",
    role: "Software Developer Intern – AL&ML",
    period: "06/2026 – 07/2026",
    place: "Chennai, India",
    tech: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "Random Forest", "SHAP", "SQL", "Flutter"],
    points: [
      "Contributed to SMARTA, an AI-powered predictive maintenance and technical support platform integrating Python, FastAPI, machine learning and RAG.",
      "Engineered a unified data ingestion pipeline across SQL databases, Excel datasets and PDF maintenance manuals.",
      "Processed 2,200+ document chunks into 384-dimensional embeddings for FAISS semantic search, with persistent vector indexing.",
      "Developed Random Forest models on 87,000+ sensor records and 21 engineered features, with SHAP-based explainability.",
      "Built FastAPI backend services for predictions, retrieval, recommendations and spare-parts lookup, connected to a Flutter frontend.",
    ],
  },
  {
    org: "AkvoSphere",
    role: "Application & IoT Development",
    period: "02/2026 – 06/2026",
    place: "Chennai, India",
    tech: ["Supabase", "Raspberry Pi", "ESP32", "IoT sensors"],
    points: [
      "Developed application features for atmospheric water generators, integrating Supabase with real-time machine monitoring for device data access and status tracking.",
      "Integrated Raspberry Pi and ESP32 systems with sensors and IoT components for data acquisition and monitoring workflows.",
    ],
  },
  {
    org: "YUVA (Government of India Initiative) & Hack Club",
    role: "Active Member",
    period: "02/2025 – Present",
    place: "Chennai, India",
    tech: [],
    points: [
      "Contribute to team coordination and event management.",
      "Helped organise a nationwide hackathon with participation from 300+ teams across India.",
    ],
  },
];

export const education = {
  school: "Vellore Institute of Technology (VIT), Chennai",
  degree: "Bachelor of Technology",
  field: "Electronics and Communications",
  period: "2024 – 2028",
  tools: ["TensorFlow", "Keras", "SSD MobileNet", "PyTorch", "Scikit-learn", "OpenCV", "Pandas", "NumPy", "Sentence Transformers", "LangChain", "SHAP", "Gymnasium", "FAISS", "FastAPI", "Flutter", "SQL", "Supabase", "Verilog HDL", "Intel Quartus Prime", "LTSpice", "Cadence Virtuoso", "MATLAB"],
};

export const recognition = [
  { title: "Top 10 of 400 teams", text: "All-India hackathon, for a vehicle safety system built on SSD MobileNet." },
  { title: "Nationwide hackathon organiser", text: "Helped organise an event with 300+ participating teams, through YUVA and Hack Club." },
  { title: "16M-parameter neural network", text: "Built a CNN image classifier reaching 97% reported accuracy across 20 categories." },
];
