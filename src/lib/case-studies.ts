export type CaseStudy = {
    slug: string;
    businessContext: string;
    objectives: string[];
    proposedApproach: string;
    architecture: string[];
    capabilities: {
        title: string;
        description: string;
    }[];
    expectedBenefits: string[];
    implementationPhases: {
        title: string;
        description: string;
    }[];
};

export const caseStudies: CaseStudy[] = [
    {
        slug: "enterprise-erp",

        businessContext:
            "Organizations managing finance, procurement, inventory, and operations across disconnected systems can experience inconsistent information and fragmented business processes.",

        objectives: [
            "Centralize important business operations.",
            "Improve consistency across financial and operational data.",
            "Establish structured approval and authorization workflows.",
            "Provide management with consolidated operational visibility.",
        ],

        proposedApproach:
            "Design a modular ERP solution that connects core business functions through a centralized data architecture, standardized business rules, and integrated operational workflows.",

        architecture: [
            "Centralized relational database",
            "Modular business application services",
            "Role-based access control",
            "REST API integration layer",
            "Operational reporting and analytics",
        ],

        capabilities: [
            {
                title: "Financial Management",
                description:
                    "Support financial transactions, accounting structures, reporting, and controlled business operations.",
            },
            {
                title: "Inventory Management",
                description:
                    "Manage inventory records, stock movements, and operational visibility.",
            },
            {
                title: "Procurement Management",
                description:
                    "Structure purchase requests, approval processes, and procurement records.",
            },
            {
                title: "Management Reporting",
                description:
                    "Provide consolidated reporting views to support business monitoring and decision-making.",
            },
        ],

        expectedBenefits: [
            "More consistent business information.",
            "Improved visibility across operational functions.",
            "Standardized transaction and approval processes.",
            "A structured foundation for future system expansion.",
        ],

        implementationPhases: [
            {
                title: "Business Analysis",
                description:
                    "Document existing processes, functional requirements, and business rules.",
            },
            {
                title: "Solution Architecture",
                description:
                    "Define application modules, data structures, integrations, and security boundaries.",
            },
            {
                title: "Development",
                description:
                    "Implement business modules, transaction workflows, and reporting capabilities.",
            },
            {
                title: "Testing & Deployment",
                description:
                    "Validate business scenarios, user permissions, data integrity, and deployment readiness.",
            },
        ],
    },

    {
        slug: "customer-portal",

        businessContext:
            "Customers may need to contact different departments to access information, submit requests, retrieve documents, or track the status of ongoing activities.",

        objectives: [
            "Provide a centralized customer experience.",
            "Enable secure customer account access.",
            "Allow customers to submit and track requests.",
            "Improve visibility into customer interactions.",
        ],

        proposedApproach:
            "Build a responsive customer portal with secure authentication, account management, structured request handling, and role-aware access to business information.",

        architecture: [
            "Next.js application frontend",
            "Firebase Authentication",
            "Cloud Firestore data services",
            "Server-side authorization",
            "Secure document access",
        ],

        capabilities: [
            {
                title: "Customer Accounts",
                description:
                    "Support customer registration, authentication, profiles, and account settings.",
            },
            {
                title: "Request Management",
                description:
                    "Allow customers to submit requests and follow their processing status.",
            },
            {
                title: "Document Access",
                description:
                    "Provide controlled access to relevant customer documents.",
            },
            {
                title: "Customer Dashboard",
                description:
                    "Present account information, notifications, and recent customer activity.",
            },
        ],

        expectedBenefits: [
            "A more consistent digital customer experience.",
            "Centralized customer interaction records.",
            "Improved request visibility.",
            "Reduced dependence on disconnected communication channels.",
        ],

        implementationPhases: [
            {
                title: "Experience Design",
                description:
                    "Define customer journeys, navigation, and portal requirements.",
            },
            {
                title: "Authentication & Security",
                description:
                    "Establish identity management, account access, and authorization controls.",
            },
            {
                title: "Portal Development",
                description:
                    "Build customer dashboards, request management, and document features.",
            },
            {
                title: "Validation & Release",
                description:
                    "Test account boundaries, access permissions, responsiveness, and user journeys.",
            },
        ],
    },

    {
        slug: "workflow-automation",

        businessContext:
            "Manual business approvals and repetitive operational activities can create inconsistent execution, limited traceability, and unnecessary administrative effort.",

        objectives: [
            "Standardize business approval processes.",
            "Define clear workflow responsibilities.",
            "Maintain an activity history.",
            "Improve visibility into pending and completed tasks.",
        ],

        proposedApproach:
            "Develop a configurable workflow solution with defined stages, approval rules, notifications, and traceable activity records.",

        architecture: [
            "Workflow configuration layer",
            "Business rules engine",
            "Role-based approval services",
            "Notification service",
            "Workflow activity records",
        ],

        capabilities: [
            {
                title: "Approval Management",
                description:
                    "Define approval stages, assigned reviewers, and decision rules.",
            },
            {
                title: "Task Assignment",
                description:
                    "Route activities to the appropriate users or business roles.",
            },
            {
                title: "Notifications",
                description:
                    "Notify relevant users about assignments, decisions, and workflow changes.",
            },
            {
                title: "Activity Tracking",
                description:
                    "Maintain traceable records of workflow activities and decisions.",
            },
        ],

        expectedBenefits: [
            "More consistent process execution.",
            "Improved accountability.",
            "Better visibility into approval activities.",
            "A structured record of business decisions.",
        ],

        implementationPhases: [
            {
                title: "Process Discovery",
                description:
                    "Identify manual activities, approval responsibilities, and process exceptions.",
            },
            {
                title: "Workflow Design",
                description:
                    "Define workflow stages, decision rules, and authorization requirements.",
            },
            {
                title: "Automation Development",
                description:
                    "Implement task routing, notifications, and workflow execution.",
            },
            {
                title: "Process Validation",
                description:
                    "Test approval paths, exceptions, permissions, and audit records.",
            },
        ],
    },

    {
        slug: "business-intelligence",

        businessContext:
            "Business information spread across databases and operational systems can make consolidated reporting and management analysis difficult.",

        objectives: [
            "Bring relevant business information into consolidated views.",
            "Support structured management reporting.",
            "Improve access to operational indicators.",
            "Establish consistent reporting definitions.",
        ],

        proposedApproach:
            "Develop a reporting and analytics architecture that organizes relevant business data into management dashboards and structured analytical views.",

        architecture: [
            "Source database integration",
            "Data extraction and transformation",
            "Reporting data structures",
            "Analytical query layer",
            "Dashboard presentation layer",
        ],

        capabilities: [
            {
                title: "Management Dashboards",
                description:
                    "Present business information through organized dashboard views.",
            },
            {
                title: "Operational Reports",
                description:
                    "Provide structured reporting for relevant operational activities.",
            },
            {
                title: "Data Consolidation",
                description:
                    "Organize information from multiple approved data sources.",
            },
            {
                title: "Analytical Views",
                description:
                    "Support business analysis through defined measures and reporting dimensions.",
            },
        ],

        expectedBenefits: [
            "More accessible business information.",
            "Consistent reporting definitions.",
            "Improved management visibility.",
            "A foundation for further analytical capabilities.",
        ],

        implementationPhases: [
            {
                title: "Reporting Requirements",
                description:
                    "Identify business questions, report consumers, and required indicators.",
            },
            {
                title: "Data Assessment",
                description:
                    "Review source systems, data quality, and integration requirements.",
            },
            {
                title: "Analytics Development",
                description:
                    "Develop data structures, queries, dashboards, and reporting interfaces.",
            },
            {
                title: "Reconciliation & Validation",
                description:
                    "Verify calculations, source data consistency, and report accuracy.",
            },
        ],
    },

    {
        slug: "database-modernization",

        businessContext:
            "Legacy database environments may contain complex dependencies, inconsistent structures, and performance constraints that make application maintenance and integration more difficult.",

        objectives: [
            "Improve database maintainability.",
            "Review database performance and query efficiency.",
            "Establish consistent data structures.",
            "Support integration with modern applications.",
        ],

        proposedApproach:
            "Apply a structured database engineering approach covering schema assessment, SQL optimization, PL/SQL development, integration, and controlled modernization.",

        architecture: [
            "Relational database architecture",
            "Data modeling and normalization",
            "Optimized SQL and PL/SQL",
            "Application integration interfaces",
            "Backup and recovery planning",
        ],

        capabilities: [
            {
                title: "Database Assessment",
                description:
                    "Review database objects, dependencies, data structures, and operational requirements.",
            },
            {
                title: "SQL Optimization",
                description:
                    "Analyze queries, execution plans, indexing, and database performance considerations.",
            },
            {
                title: "PL/SQL Engineering",
                description:
                    "Develop and maintain database packages, procedures, functions, and triggers.",
            },
            {
                title: "Integration Readiness",
                description:
                    "Prepare database services and interfaces for integration with application platforms.",
            },
        ],

        expectedBenefits: [
            "Improved database maintainability.",
            "More structured database development.",
            "Better visibility into performance bottlenecks.",
            "A clearer foundation for application modernization.",
        ],

        implementationPhases: [
            {
                title: "Environment Assessment",
                description:
                    "Review database configuration, schemas, dependencies, and application usage.",
            },
            {
                title: "Technical Analysis",
                description:
                    "Identify performance issues, structural concerns, and modernization priorities.",
            },
            {
                title: "Engineering & Optimization",
                description:
                    "Implement approved database changes and application integration improvements.",
            },
            {
                title: "Testing & Documentation",
                description:
                    "Validate data integrity, performance behavior, recovery considerations, and technical documentation.",
            },
        ],
    },

    {
        slug: "cloud-platform",

        businessContext:
            "Traditional application environments may limit deployment flexibility, integration options, and access to services across different user locations.",

        objectives: [
            "Design a modular application architecture.",
            "Support secure access to application services.",
            "Establish clear integration boundaries.",
            "Prepare the platform for future growth.",
        ],

        proposedApproach:
            "Design a cloud-ready application platform using modern frontend technologies, managed backend services, secure authentication, and clearly defined APIs.",

        architecture: [
            "Next.js application layer",
            "Firebase Authentication",
            "Cloud-hosted data services",
            "Server-side API endpoints",
            "Environment-based deployment configuration",
        ],

        capabilities: [
            {
                title: "Application Platform",
                description:
                    "Build modular web application interfaces around defined business requirements.",
            },
            {
                title: "Identity & Access",
                description:
                    "Implement authentication and authorization controls for application users.",
            },
            {
                title: "API Integration",
                description:
                    "Connect application services through structured API interfaces.",
            },
            {
                title: "Deployment Architecture",
                description:
                    "Prepare environments and deployment configurations for controlled application releases.",
            },
        ],

        expectedBenefits: [
            "A modular application foundation.",
            "More flexible deployment architecture.",
            "Clearer integration boundaries.",
            "A structured path for future platform expansion.",
        ],

        implementationPhases: [
            {
                title: "Platform Requirements",
                description:
                    "Identify application needs, users, integrations, and operational constraints.",
            },
            {
                title: "Architecture Design",
                description:
                    "Define frontend, backend, authentication, data, and deployment architecture.",
            },
            {
                title: "Platform Implementation",
                description:
                    "Develop application modules, API interfaces, and platform integrations.",
            },
            {
                title: "Deployment Readiness",
                description:
                    "Validate environment configuration, security controls, and release procedures.",
            },
        ],
    },
];

export function getCaseStudyBySlug(slug: string) {
    return caseStudies.find(
        (caseStudy) => caseStudy.slug === slug
    );
}