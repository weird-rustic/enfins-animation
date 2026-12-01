
export type Industry = {
    slug: string;
    name: string;
    eyebrow: string;
    headline: string;
    description: string;
    introduction: string;
    challenges: {
        title: string;
        description: string;
    }[];
    solutions: {
        title: string;
        description: string;
        capabilities: string[];
    }[];
    capabilities: string[];
    integrations: string[];
    outcomes: string[];
    closingTitle: string;
    closingDescription: string;
};

export const industries: Industry[] = [
    {
        slug: "banking-finance",
        name: "Banking & Finance",
        eyebrow: "FINANCIAL SERVICES TECHNOLOGY",
        headline: "Connected technology for complex financial operations.",
        description:
            "Explore enterprise applications, data management, reporting and workflow automation designed around financial business requirements.",
        introduction:
            "Financial organizations depend on accurate information, controlled processes and reliable operational systems. Technology must support financial workflows while helping teams maintain visibility across business activities.",
        challenges: [
            {
                title: "Disconnected financial systems",
                description:
                    "Information distributed across separate applications can make it harder to maintain consistent operational visibility.",
            },
            {
                title: "Complex reporting requirements",
                description:
                    "Financial teams need structured information and dependable reporting processes to support business decisions.",
            },
            {
                title: "Manual operational workflows",
                description:
                    "Repetitive processes can increase administrative effort and make process monitoring more difficult.",
            },
            {
                title: "Data consistency",
                description:
                    "Maintaining consistent information across applications is essential for reliable financial operations.",
            },
        ],
        solutions: [
            {
                title: "Financial management applications",
                description:
                    "Applications that organize financial information and support structured business processes.",
                capabilities: [
                    "Financial data management",
                    "Transaction workflow support",
                    "Operational information management",
                ],
            },
            {
                title: "Reporting and analytics",
                description:
                    "Reporting solutions that help organize business information and improve operational visibility.",
                capabilities: [
                    "Management reporting",
                    "Operational dashboards",
                    "Data analysis",
                ],
            },
            {
                title: "Workflow automation",
                description:
                    "Structured workflows that help reduce repetitive administrative activities.",
                capabilities: [
                    "Approval workflows",
                    "Process tracking",
                    "Automated notifications",
                ],
            },
        ],
        capabilities: [
            "Enterprise application development",
            "Financial data management",
            "Reporting and analytics",
            "Workflow automation",
            "Database development",
            "System integration",
        ],
        integrations: [
            "ERP and financial applications",
            "Relational database systems",
            "Reporting and business intelligence tools",
            "Internal business applications",
            "Secure application interfaces",
        ],
        outcomes: [
            "More organized financial information",
            "Improved visibility into business processes",
            "Reduced reliance on repetitive manual activities",
            "More consistent reporting workflows",
        ],
        closingTitle: "Build a stronger foundation for financial operations.",
        closingDescription:
            "Discuss your financial systems, reporting requirements and operational technology challenges with our team.",
    },
    {
        slug: "healthcare",
        name: "Healthcare",
        eyebrow: "HEALTHCARE TECHNOLOGY",
        headline: "Connected systems for healthcare administration and operations.",
        description:
            "Explore digital applications and information management solutions that support healthcare administration, operational workflows and reporting.",
        introduction:
            "Healthcare organizations coordinate people, information and administrative processes across many operational areas. Well-designed information systems can help organize these activities and support more connected workflows.",
        challenges: [
            {
                title: "Fragmented information",
                description:
                    "Information spread across disconnected applications can make administrative coordination difficult.",
            },
            {
                title: "Administrative workload",
                description:
                    "Manual administrative processes can consume time that teams could use for other operational priorities.",
            },
            {
                title: "Operational visibility",
                description:
                    "Managers need structured reporting to understand administrative activities and organizational performance.",
            },
            {
                title: "Application integration",
                description:
                    "Different systems may need to exchange information through controlled and consistent interfaces.",
            },
        ],
        solutions: [
            {
                title: "Healthcare information applications",
                description:
                    "Business applications designed to organize administrative information and operational records.",
                capabilities: [
                    "Structured information management",
                    "Administrative record workflows",
                    "Role-based application access",
                ],
            },
            {
                title: "Administrative workflow systems",
                description:
                    "Digital workflows that help coordinate routine administrative activities.",
                capabilities: [
                    "Request management",
                    "Approval processes",
                    "Task tracking",
                ],
            },
            {
                title: "Operational reporting",
                description:
                    "Reporting tools that help management review administrative and operational information.",
                capabilities: [
                    "Operational dashboards",
                    "Management reports",
                    "Information summaries",
                ],
            },
        ],
        capabilities: [
            "Business application development",
            "Information management",
            "Workflow automation",
            "Database solutions",
            "Reporting and analytics",
            "Application integration",
        ],
        integrations: [
            "Healthcare administration applications",
            "Database management systems",
            "Reporting platforms",
            "Internal organizational systems",
            "Secure application interfaces",
        ],
        outcomes: [
            "More structured administrative information",
            "Better coordination of operational workflows",
            "Improved access to management information",
            "Reduced repetitive administrative tasks",
        ],
        closingTitle: "Improve the way healthcare operations are managed.",
        closingDescription:
            "Discuss your administrative systems, information requirements and digital workflow opportunities with our team.",
    },
    {
        slug: "manufacturing",
        name: "Manufacturing",
        eyebrow: "MANUFACTURING TECHNOLOGY",
        headline: "Technology that connects manufacturing operations.",
        description:
            "Explore enterprise applications and integrated systems supporting production planning, inventory, procurement and supply chain operations.",
        introduction:
            "Manufacturing operations depend on coordination between production, materials, procurement, inventory and distribution. Connected business applications can help organizations manage information across these operational areas.",
        challenges: [
            {
                title: "Disconnected operational data",
                description:
                    "Separate systems can make it difficult to maintain a consistent view of production and inventory information.",
            },
            {
                title: "Inventory visibility",
                description:
                    "Organizations need timely information about stock levels, material movements and inventory activities.",
            },
            {
                title: "Procurement coordination",
                description:
                    "Procurement processes require coordination between requests, approvals, suppliers and inventory needs.",
            },
            {
                title: "Production information",
                description:
                    "Management needs organized production information to monitor activities and review operational performance.",
            },
        ],
        solutions: [
            {
                title: "Production information systems",
                description:
                    "Business applications that organize production-related information and operational workflows.",
                capabilities: [
                    "Production planning information",
                    "Operational activity tracking",
                    "Production reporting",
                ],
            },
            {
                title: "Inventory and procurement management",
                description:
                    "Connected workflows for managing inventory information and procurement activities.",
                capabilities: [
                    "Inventory information management",
                    "Procurement request workflows",
                    "Stock movement reporting",
                ],
            },
            {
                title: "Supply chain integration",
                description:
                    "Application integration that helps connect information across operational systems.",
                capabilities: [
                    "System-to-system data exchange",
                    "Operational reporting",
                    "Business process integration",
                ],
            },
        ],
        capabilities: [
            "ERP application development",
            "Inventory management systems",
            "Database development",
            "Procurement workflows",
            "Operational reporting",
            "System integration",
        ],
        integrations: [
            "ERP and inventory applications",
            "Procurement systems",
            "Production information systems",
            "Relational databases",
            "Reporting platforms",
        ],
        outcomes: [
            "More connected operational information",
            "Improved inventory visibility",
            "Structured procurement workflows",
            "Better access to production reporting",
        ],
        closingTitle: "Connect the information behind your operations.",
        closingDescription:
            "Discuss your production, inventory, procurement and supply chain technology requirements with our team.",
    },
    {
        slug: "retail-ecommerce",
        name: "Retail & E-commerce",
        eyebrow: "COMMERCE TECHNOLOGY",
        headline: "Connected commerce experiences and business operations.",
        description:
            "Explore digital platforms and integrated business systems supporting online commerce, sales, inventory and customer management.",
        introduction:
            "Retail and e-commerce organizations manage customer interactions, product information, sales, inventory and order-related activities. Connected applications can help organize these processes across digital and operational channels.",
        challenges: [
            {
                title: "Disconnected sales channels",
                description:
                    "Separate online and operational systems can make it difficult to maintain consistent business information.",
            },
            {
                title: "Inventory coordination",
                description:
                    "Sales and inventory information need to remain aligned across different business channels.",
            },
            {
                title: "Customer information management",
                description:
                    "Organizations need structured customer information to coordinate interactions and service activities.",
            },
            {
                title: "Order process visibility",
                description:
                    "Businesses need clear information about order-related workflows and operational status.",
            },
        ],
        solutions: [
            {
                title: "E-commerce applications",
                description:
                    "Digital commerce applications supporting online product presentation and customer interactions.",
                capabilities: [
                    "Product catalogue management",
                    "Customer-facing web applications",
                    "Commerce workflow support",
                ],
            },
            {
                title: "Sales and inventory systems",
                description:
                    "Business applications that organize sales and inventory information.",
                capabilities: [
                    "Sales information management",
                    "Inventory reporting",
                    "Operational dashboards",
                ],
            },
            {
                title: "Customer and order workflows",
                description:
                    "Connected applications for managing customer information and order-related activities.",
                capabilities: [
                    "Customer information management",
                    "Order workflow tracking",
                    "Business notifications",
                ],
            },
        ],
        capabilities: [
            "E-commerce development",
            "Customer-facing portals",
            "Inventory applications",
            "Database solutions",
            "Business reporting",
            "Application integration",
        ],
        integrations: [
            "E-commerce platforms",
            "Inventory and ERP applications",
            "Customer management systems",
            "Payment service interfaces",
            "Reporting and analytics tools",
        ],
        outcomes: [
            "More organized commerce information",
            "Improved coordination of sales and inventory data",
            "More structured customer workflows",
            "Better visibility into order-related activities",
        ],
        closingTitle: "Build connected digital commerce operations.",
        closingDescription:
            "Discuss your e-commerce platform, inventory systems and customer experience requirements with our team.",
    },
    {
        slug: "education",
        name: "Education",
        eyebrow: "EDUCATION TECHNOLOGY",
        headline: "Digital systems for educational administration and learning.",
        description:
            "Explore information systems and digital applications supporting student administration, learning platforms and institutional workflows.",
        introduction:
            "Educational institutions coordinate student information, academic administration, staff activities and learning processes. Integrated applications can help organize institutional information and improve administrative coordination.",
        challenges: [
            {
                title: "Student information management",
                description:
                    "Institutions need structured information to manage student records and related administrative activities.",
            },
            {
                title: "Administrative processes",
                description:
                    "Manual processes can create additional work across admissions, administration and institutional operations.",
            },
            {
                title: "Disconnected learning tools",
                description:
                    "Different applications can make it harder to coordinate information across learning and administrative environments.",
            },
            {
                title: "Institutional reporting",
                description:
                    "Management requires organized information to review institutional activities and administrative performance.",
            },
        ],
        solutions: [
            {
                title: "Student information applications",
                description:
                    "Applications that organize student-related information and administrative records.",
                capabilities: [
                    "Student record management",
                    "Administrative workflows",
                    "Information access controls",
                ],
            },
            {
                title: "Digital learning platforms",
                description:
                    "Web-based applications supporting digital learning activities and educational resources.",
                capabilities: [
                    "Learning content access",
                    "User and course management",
                    "Digital learning workflows",
                ],
            },
            {
                title: "Institutional management systems",
                description:
                    "Business applications that help coordinate institutional administrative activities.",
                capabilities: [
                    "Administrative process management",
                    "Institutional reporting",
                    "Workflow automation",
                ],
            },
        ],
        capabilities: [
            "Student management applications",
            "Web-based learning systems",
            "Database development",
            "Administrative automation",
            "Institutional reporting",
            "Application integration",
        ],
        integrations: [
            "Student information systems",
            "Learning management platforms",
            "Institutional databases",
            "Reporting applications",
            "Identity and access systems",
        ],
        outcomes: [
            "More structured student information",
            "Improved administrative coordination",
            "Better access to institutional reporting",
            "More organized digital learning workflows",
        ],
        closingTitle: "Modernize your institution's digital environment.",
        closingDescription:
            "Discuss your student administration, learning platform and institutional technology requirements with our team.",
    },
    {
        slug: "professional-services",
        name: "Professional Services",
        eyebrow: "PROFESSIONAL SERVICES TECHNOLOGY",
        headline: "Connected applications for service-driven organizations.",
        description:
            "Explore business applications supporting project coordination, client management, resource planning and internal workflows.",
        introduction:
            "Professional services organizations coordinate clients, projects, people, resources and business administration. Connected applications can help teams organize work and maintain visibility across ongoing activities.",
        challenges: [
            {
                title: "Project coordination",
                description:
                    "Teams need consistent information about project activities, responsibilities and progress.",
            },
            {
                title: "Client information management",
                description:
                    "Client information distributed across different tools can make service coordination more difficult.",
            },
            {
                title: "Resource visibility",
                description:
                    "Organizations need structured information about people, assignments and resource utilization.",
            },
            {
                title: "Administrative workload",
                description:
                    "Manual reporting and internal processes can reduce time available for client and project work.",
            },
        ],
        solutions: [
            {
                title: "Project management applications",
                description:
                    "Applications that organize project information, activities and delivery workflows.",
                capabilities: [
                    "Project information management",
                    "Task and milestone tracking",
                    "Project reporting",
                ],
            },
            {
                title: "Client portals and applications",
                description:
                    "Web applications that provide structured access to client-related information and interactions.",
                capabilities: [
                    "Client information access",
                    "Request submission workflows",
                    "Document management",
                ],
            },
            {
                title: "Business workflow systems",
                description:
                    "Digital workflows that help coordinate internal administrative and operational activities.",
                capabilities: [
                    "Approval workflows",
                    "Resource information management",
                    "Operational dashboards",
                ],
            },
        ],
        capabilities: [
            "Project management systems",
            "Customer and client portals",
            "Business application development",
            "Workflow automation",
            "Database solutions",
            "Operational reporting",
        ],
        integrations: [
            "Project management applications",
            "Customer relationship systems",
            "Document management platforms",
            "Business databases",
            "Reporting tools",
        ],
        outcomes: [
            "More organized project information",
            "Improved client information access",
            "Better visibility into resource assignments",
            "More consistent administrative workflows",
        ],
        closingTitle: "Give your service teams better-connected tools.",
        closingDescription:
            "Discuss your project management, client portal and business application requirements with our team.",
    },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
    return industries.find((industry) => industry.slug === slug);
}
