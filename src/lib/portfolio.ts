export type PortfolioCategory =
    | "Enterprise Solutions"
    | "Web Applications"
    | "Automation"
    | "Data & Analytics";

export type PortfolioProject = {
    id: string;
    title: string;
    category: PortfolioCategory;
    description: string;
    challenge: string;
    solution: string;
    technologies: string[];
    icon: "erp" | "portal" | "automation" | "analytics" | "database" | "cloud";
    featured: boolean;
};

export const portfolioProjects: PortfolioProject[] = [
    {
        id: "enterprise-erp",
        title: "Enterprise Resource Planning",
        category: "Enterprise Solutions",
        description:
            "A conceptual enterprise platform connecting financial management, inventory, procurement, and operational workflows.",
        challenge:
            "Disconnected business operations can create inconsistent data, manual processes, and limited visibility.",
        solution:
            "A centralized ERP architecture designed to integrate core business functions and standardize operational processes.",
        technologies: [
            "Oracle Database",
            "PL/SQL",
            "Enterprise Architecture",
            "Business Intelligence",
        ],
        icon: "erp",
        featured: true,
    },
    {
        id: "customer-portal",
        title: "Customer Management Portal",
        category: "Web Applications",
        description:
            "A secure self-service portal concept for customers to manage profiles, requests, documents, and business interactions.",
        challenge:
            "Customers often rely on disconnected communication channels to access services and track requests.",
        solution:
            "A centralized customer portal with role-based access, account management, and request tracking.",
        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Firebase",
        ],
        icon: "portal",
        featured: true,
    },
    {
        id: "workflow-automation",
        title: "Business Workflow Automation",
        category: "Automation",
        description:
            "A workflow automation concept designed to standardize approvals, notifications, and business processes.",
        challenge:
            "Manual approval processes can create delays, inconsistent execution, and limited process visibility.",
        solution:
            "A configurable workflow architecture with approval stages, notifications, and activity tracking.",
        technologies: [
            "PL/SQL",
            "REST APIs",
            "Workflow Design",
            "Database Automation",
        ],
        icon: "automation",
        featured: true,
    },
    {
        id: "business-intelligence",
        title: "Business Intelligence Dashboard",
        category: "Data & Analytics",
        description:
            "A management dashboard concept that brings operational information and business indicators into one interface.",
        challenge:
            "Business information distributed across systems makes reporting and decision-making difficult.",
        solution:
            "A centralized reporting experience designed around structured data, analytical views, and management insights.",
        technologies: [
            "SQL",
            "Oracle Database",
            "Data Visualization",
            "Reporting",
        ],
        icon: "analytics",
        featured: false,
    },
    {
        id: "database-modernization",
        title: "Database Modernization",
        category: "Enterprise Solutions",
        description:
            "A database modernization concept focused on maintainability, performance, and reliable data architecture.",
        challenge:
            "Legacy database environments can become difficult to maintain, scale, and integrate with modern applications.",
        solution:
            "A structured modernization approach covering database architecture, SQL optimization, and application integration.",
        technologies: [
            "Oracle Database",
            "SQL",
            "PL/SQL",
            "Database Performance",
        ],
        icon: "database",
        featured: false,
    },
    {
        id: "cloud-platform",
        title: "Cloud-Ready Application Platform",
        category: "Web Applications",
        description:
            "A cloud-ready application architecture concept designed for secure access, maintainability, and future growth.",
        challenge:
            "Traditional application architectures may limit accessibility, integration, and deployment flexibility.",
        solution:
            "A modular application architecture with cloud infrastructure, API integration, and secure authentication.",
        technologies: [
            "Next.js",
            "Firebase",
            "REST APIs",
            "Cloud Architecture",
        ],
        icon: "cloud",
        featured: false,
    },
];

export const portfolioCategories: PortfolioCategory[] = [
    "Enterprise Solutions",
    "Web Applications",
    "Automation",
    "Data & Analytics",
];