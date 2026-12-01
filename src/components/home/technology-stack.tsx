import {
    Database,
    Monitor,
    Server,
    Cloud,
    GitBranch,
    Layers3,
    Cpu,
} from "lucide-react";

import styles from "./technology-stack.module.scss";

const technologyCategories = [
    {
        number: "01",
        title: "ERP & Enterprise Systems",
        description:
            "Enterprise platforms that support financial management, business operations, and organizational workflows.",
        icon: Layers3,
        technologies: [
            "Oracle E-Business Suite",
            "Oracle Fusion Cloud",
            "SAP",
            "Microsoft Dynamics",
        ],
    },
    {
        number: "02",
        title: "Databases",
        description:
            "Database technologies for managing, storing, querying, and protecting business information.",
        icon: Database,
        technologies: [
            "Oracle Database",
            "PostgreSQL",
            "Microsoft SQL Server",
            "Firebase",
        ],
    },
    {
        number: "03",
        title: "Frontend Development",
        description:
            "Modern frontend technologies for building responsive, accessible, and intuitive user interfaces.",
        icon: Monitor,
        technologies: [
            "React",
            "Next.js",
            "Angular",
            "HTML5",
            "CSS3",
            "TypeScript",
        ],
    },
    {
        number: "04",
        title: "Backend Development",
        description:
            "Backend technologies for business logic, APIs, integrations, and application services.",
        icon: Server,
        technologies: [
            "Node.js",
            ".NET",
            "Java",
            "Python",
            "REST APIs",
        ],
    },
    {
        number: "05",
        title: "Cloud & Infrastructure",
        description:
            "Cloud platforms and infrastructure tools for deploying, operating, and scaling applications.",
        icon: Cloud,
        technologies: [
            "Microsoft Azure",
            "Amazon Web Services",
            "Google Cloud",
            "Docker",
        ],
    },
    {
        number: "06",
        title: "Development & Collaboration",
        description:
            "Tools that support source control, API testing, development workflows, and team collaboration.",
        icon: GitBranch,
        technologies: [
            "Git",
            "GitHub",
            "Visual Studio Code",
            "Postman",
        ],
    },
];

export default function TechnologyStack() {
    return (
        <section
            id="technology"
            className={styles.section}
        >
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        TECHNOLOGY ECOSYSTEM
                    </span>

                    <h2 className={styles.heading}>
                        Technologies That <span>Power Innovation</span>
                    </h2>

                    <p className={styles.introduction}>
                        We bring together enterprise platforms, modern development
                        frameworks, databases, and cloud technologies to address
                        different business and technical requirements.
                    </p>
                </div>

                <div className={styles.categoriesGrid}>
                    {technologyCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <article
                                key={category.number}
                                className={styles.categoryCard}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrapper}>
                                        <Icon
                                            size={25}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    <span className={styles.categoryNumber}>
                                        {category.number}
                                    </span>
                                </div>

                                <h3 className={styles.cardTitle}>
                                    {category.title}
                                </h3>

                                <p className={styles.cardDescription}>
                                    {category.description}
                                </p>

                                <div className={styles.technologyList}>
                                    {category.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className={styles.technologyTag}
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottomMessage}>
                    <div className={styles.messageIcon}>
                        <Cpu size={26} strokeWidth={1.7} />
                    </div>

                    <div className={styles.messageContent}>
                        <h3>Technology should serve the business.</h3>

                        <p>
                            The right technology depends on your business objectives,
                            existing systems, technical requirements, and future plans.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}