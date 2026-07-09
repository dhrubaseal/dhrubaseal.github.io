export type Project = {
    title: string;
    description: string;
    icon: string;
    tags: string[];
    href?: string;
};

export const projects: Project[] = [
    {
        title: 'Jane Street Real-Time Market Data Forecasting',
        description: 'Predicting financial market responders using real-world data. Developed sophisticated models for real-time market analysis using advanced ML techniques.',
        icon: 'chart-line',
        tags: ['ML', 'Forecasting'],
        href: 'https://github.com/dhrubaseal/jane-street-market-prediction',
    },
    {
        title: 'Football Analytics',
        description: 'Advanced computer vision project for football game analytics. Implements player tracking, movement analysis, and game statistics using YOLO and OpenCV.',
        icon: 'futbol',
        tags: ['YOLO', 'OpenCV'],
        href: 'https://github.com/dhrubaseal/football-analytics',
    },
    {
        title: 'GRC Compliance RAG Platform',
        description: 'Production RAG pipeline enabling natural-language querying over 7+ compliance frameworks (PCI DSS, ISO 27001, SOC 2, NIST CSF, HIPAA, GDPR), with multi-provider LLM failover and a dual ChromaDB/Qdrant vector store.',
        icon: 'shield-halved',
        tags: ['RAG', 'GRC', 'LLM'],
    },
    {
        title: 'AWS Compliance MCP Server',
        description: 'Production-grade MCP server exposing 43 read-only AWS compliance tools via the FastMCP SDK, letting AI assistants query real-time infrastructure across IAM, S3, EC2, VPC, KMS, CloudTrail, GuardDuty, and Security Hub.',
        icon: 'server',
        tags: ['MCP', 'AWS'],
    },
    {
        title: 'Threat Intelligence Platform',
        description: 'Cybersecurity intelligence platform aggregating real-time threat data from VirusTotal, GreyNoise, Shodan, and HaveIBeenPwned, with LLM-powered summarization and automated CVE scoring.',
        icon: 'bug',
        tags: ['Threat Intel', 'CVE'],
    },
];
