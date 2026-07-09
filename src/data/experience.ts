export type Experience = {
    role: string;
    company: string;
    dateRange: string;
    bullets: string[];
    emphasis: 'primary' | 'muted';
};

export const experience: Experience[] = [
    {
        role: 'Artificial Intelligence Engineer',
        company: 'Ampcus Cyber',
        dateRange: 'May 2025 – Present',
        emphasis: 'primary',
        bullets: [
            'Architected a production RAG pipeline for a GRC compliance platform enabling natural language querying over 7+ frameworks (PCI DSS, ISO 27001, SOC 2, NIST CSF, HIPAA, GDPR, PCI PIN) using Anthropic Claude and OpenAI GPT, achieving 95%+ query accuracy',
            'Designed a multi-provider LLM failover architecture with automatic retry logic ensuring 99%+ AI service availability',
            'Built a dual vector store abstraction layer supporting ChromaDB and Qdrant with configurable local (FastEmbed) and cloud (OpenAI text-embedding-3-large) embeddings',
            'Developed an end-to-end document processing pipeline supporting PDF, DOCX, XLSX, TXT, and images with OCR via OpenAI Vision API and semantic chunking via LangChain',
            'Implemented a stateful LangGraph compliance assessment workflow with heuristic-based routing between Chain-of-Thought and Tree-of-Thought reasoning strategies',
            'Built a production-grade MCP server exposing 43 read-only AWS compliance tools via FastMCP SDK, enabling AI assistants (Cursor, Claude) to query real-time AWS infrastructure across IAM, S3, EC2, VPC, KMS, CloudTrail, GuardDuty, and Security Hub',
            'Architected a DDD modular monolith backend (FastAPI/Python) with 10+ domain modules, MongoDB, Redis, and MinIO; containerized with Docker Compose',
            'Built a cybersecurity intelligence platform aggregating real-time threat data via VirusTotal, GreyNoise, Shodan, and HaveIBeenPwned with LLM-powered summarization and automated CVE scoring',
        ],
    },
    {
        role: 'Machine Learning Engineer',
        company: 'CornerstoneX',
        dateRange: 'Oct 2024 – Nov 2024',
        emphasis: 'primary',
        bullets: [
            'Developed a multilingual voice assistant supporting 19+ languages using Python, integrating speech recognition, OpenAI GPT-3.5, and M2M100 translation models',
            'Engineered a real-time sign language detection system using YOLO and MediaPipe with MLPClassifier for gesture recognition and GPT-4 integration for natural language responses',
            'Built a smart media processing application integrating OpenCV, EasyOCR, and YOLO with real-time audio feedback via text-to-speech synthesis',
            'Architected a virtual dietitian platform using RandomForestRegressor, FAISS, GPT-3.5, and PyTorch-based neural networks for nutrient optimization',
            "Implemented multithreaded processing using Python's threading and queue systems for smooth real-time video performance",
            'Created responsive GUI applications using Tkinter and Streamlit with real-time visualization and efficient state management',
        ],
    },
    {
        role: 'Machine Learning Engineer',
        company: 'Genie AI',
        dateRange: 'Jun 2024 – Oct 2024',
        emphasis: 'primary',
        bullets: [
            'Designed and implemented machine learning architectures for an AI assistant and related applications',
            'Developed an NLP chatbot trained on proprietary datasets',
            'Trained, tested, and optimized NLP models to improve understanding and generation of natural language',
            'Collaborated with data scientists and AI researchers to develop innovative algorithms for AI assistant capabilities',
            'Integrated machine learning models into production systems ensuring scalability, reliability, and performance',
        ],
    },
    {
        role: 'Machine Learning Engineer',
        company: 'Starinco',
        dateRange: 'Sept 2023 – Dec 2023',
        emphasis: 'primary',
        bullets: [
            'Proficient with annotation tools Labelimg, Labelme, and CVAT for image and video datasets',
            'Managed datasets including train/validation/test splits and markup format translation',
            'Administered RTMIP platform and implemented analytics logic, camera management, and neural services',
            'Managed YOLO dataset augmentations and training pipelines',
            'Used ffmpeg for slicing, format translation, RTSP stream handling, and file management',
            'Performed system administration tasks including disk management and VPN setup',
        ],
    },
    {
        role: 'System Engineer',
        company: 'Tata Consultancy Services',
        dateRange: 'May 2022 – Oct 2022',
        emphasis: 'muted',
        bullets: [
            'Used data science techniques to detect and resolve server issues, reducing system downtime',
            'Optimized alarm settings using data analytics, resulting in a reduction in false alarms',
            'Implemented predictive analysis for server alarms, improving response times',
            'Developed an asset tracking system and Power BI Dashboard for infrastructure visibility',
        ],
    },
    {
        role: 'System Engineer',
        company: 'Refinitiv, an LSEG business',
        dateRange: 'Oct 2018 – May 2022',
        emphasis: 'muted',
        bullets: [
            'Monitored various systems and tools to ensure proper functioning',
            'Troubleshot and resolved incidents based on established standard operating procedures',
            'Performed regular system health checks and managed shift handovers',
            'Coordinated with SRE, ISO, and DB teams for knowledge transfer',
        ],
    },
    {
        role: 'System Security Administrator',
        company: 'State Street Global Advisors',
        dateRange: 'Mar 2018 – Sep 2018',
        emphasis: 'muted',
        bullets: [
            'Managed user accounts and access on Microsoft Active Directory in a server-based environment',
            'Managed access through GPOs and role-based access controls for multiple role-specific groups',
            'Managed authorized access across Oracle, Unix, Sybase, IBM RACF, and Citrix XenApp platforms',
            'Onboarded and configured 45+ applications to a centralized identity management tool',
        ],
    },
];
