export type SkillBlock = {
    category: string;
    tags: string[];
};

export type SkillCluster = {
    name: string;
    blocks: SkillBlock[];
};

export const skillClusters: SkillCluster[] = [
    {
        name: 'AI & ML',
        blocks: [
            {
                category: 'AI / LLMs',
                tags: [
                    'RAG Systems', 'LangGraph', 'LangChain', 'Semantic Chunking',
                    'Claude / Anthropic', 'GPT-4 / OpenAI', 'Ollama',
                    'Multi-Agent Orchestration', 'MCP Servers (FastMCP)',
                    'Chain-of-Thought', 'Tree-of-Thought',
                ],
            },
            {
                category: 'Vector DBs & Embeddings',
                tags: ['ChromaDB', 'Qdrant', 'FAISS', 'FastEmbed', 'OpenAI Embeddings'],
            },
            {
                category: 'Machine Learning',
                tags: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'MLPClassifier', 'RandomForestRegressor'],
            },
            {
                category: 'Computer Vision',
                tags: ['YOLO', 'MediaPipe', 'OpenCV', 'EasyOCR', 'Labelimg', 'CVAT', 'Labelme'],
            },
        ],
    },
    {
        name: 'Security & Cloud',
        blocks: [
            {
                category: 'AWS Security',
                tags: ['IAM', 'S3', 'EC2', 'VPC', 'KMS', 'CloudTrail', 'GuardDuty', 'Security Hub', 'boto3'],
            },
            {
                category: 'Threat Intelligence',
                tags: ['VirusTotal', 'GreyNoise', 'Shodan', 'HaveIBeenPwned', 'CVE Analysis', 'Threat Scoring'],
            },
            {
                category: 'DevOps & Cloud',
                tags: ['Docker', 'Docker Compose', 'Kubernetes', 'Git', 'GitHub', 'Linux'],
            },
        ],
    },
    {
        name: 'Platform & Tools',
        blocks: [
            {
                category: 'Backend & APIs',
                tags: ['FastAPI', 'Flask', 'SQLAlchemy', 'REST APIs', 'asyncio', 'Multithreading', 'JWT', 'OTP Systems'],
            },
            {
                category: 'Databases & Storage',
                tags: ['PostgreSQL', 'MongoDB', 'Redis', 'MinIO'],
            },
            {
                category: 'Frontend & Data',
                tags: ['React', 'Streamlit', 'Tkinter', 'NumPy', 'Pandas', 'Power BI', 'Matplotlib', 'Seaborn'],
            },
            {
                category: 'Audio & Media',
                tags: ['Speech Recognition', 'gTTS', 'M2M100', 'ffmpeg'],
            },
            {
                category: 'Languages & Platforms',
                tags: ['Python', 'SQL', 'Thomson Reuters Eikon', 'Refinitiv Workspace'],
            },
        ],
    },
];
