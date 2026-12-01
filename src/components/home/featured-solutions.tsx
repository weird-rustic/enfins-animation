
import Link from "next/link";

import {
    ArrowUpRight,
    Database,
    Workflow,
    PanelsTopLeft,
    CheckCircle2,
} from "lucide-react";

import styles from "./featured-solutions.module.scss";

const solutions = [
    {
        number: "01",
        category: "ENTERPRISE SYSTEMS",
        title: "ERP & Financial Management",
        description:
            "Support complex business operations through integrated enterprise systems designed around financial management, reporting, and operational control.",
        icon: Database,
        capabilities: [
            "Financial management",
            "Accounting and reporting",
            "Enterprise data integration",
            "Business process management",
        ],
        technologies: ["Oracle", "ERP", "SQL", "PL/SQL"],
    },
    {
        number: "02",
        category: "PROCESS AUTOMATION",
        title: "Business Process Automation",
        description:
            "Reduce repetitive manual work and improve operational consistency through structured workflows, system integrations, and automated business processes.",
        icon: Workflow,
        capabilities: [
            "Workflow automation",
            "Approval management",
            "System integration",
            "Operational reporting",
        ],
        technologies: ["APIs", "Node.js", "Database", "Cloud"],
    },
    {
        number: "03",
        category: "DIGITAL EXPERIENCES",
        title: "Customer & Business Portals",
        description:
            "Create accessible digital platforms that help customers and business teams interact with services, information, documents, and operational workflows.",
        icon: PanelsTopLeft,
        capabilities: [
            "Customer dashboards",
            "User and access management",
            "Document management",
            "Self-service functionality",
        ],
        technologies: ["Next.js", "React", "Firebase", "TypeScript"],
    },
];

export default function FeaturedSolutions() {
    return (
        <section
            id="solutions"
            className={styles.section}
        >
            <div className={styles.container}>

                {/* Section heading */}
                <div className={styles.sectionHeader}>
                    <div className={styles.headerContent}>
                        <span className={styles.eyebrow}>
                            SOLUTIONS IN FOCUS
                        </span>

                        <h2 className={styles.heading}>
                            Technology That Solves
                            <span> Business Challenges</span>
                        </h2>

                        <p className={styles.introduction}>
                            Explore the types of enterprise and digital
                            solutions that can help organizations
                            streamline operations, improve visibility,
                            and support business growth.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className={styles.headerLink}
                    >
                        Discuss Your Requirements
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

                {/* Featured solutions */}
                <div className={styles.solutionsGrid}>
                    {solutions.map((solution) => {
                        const Icon = solution.icon;

                        return (
                            <article
                                key={solution.number}
                                className={styles.solutionCard}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrapper}>
                                        <Icon
                                            size={27}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    <span className={styles.number}>
                                        {solution.number}
                                    </span>
                                </div>

                                <span className={styles.category}>
                                    {solution.category}
                                </span>

                                <h3 className={styles.cardTitle}>
                                    {solution.title}
                                </h3>

                                <p className={styles.cardDescription}>
                                    {solution.description}
                                </p>

                                <div className={styles.capabilities}>
                                    <h4>Key Capabilities</h4>

                                    <ul>
                                        {solution.capabilities.map(
                                            (capability) => (
                                                <li key={capability}>
                                                    <CheckCircle2
                                                        size={16}
                                                    />

                                                    <span>
                                                        {capability}
                                                    </span>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>

                                <div className={styles.technologyArea}>
                                    <span className={styles.technologyLabel}>
                                        TECHNOLOGY
                                    </span>

                                    <div className={styles.technologyList}>
                                        {solution.technologies.map(
                                            (technology) => (
                                                <span
                                                    key={technology}
                                                    className={styles.technology}
                                                >
                                                    {technology}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>

                                <Link
                                    href="/contact"
                                    className={styles.cardLink}
                                    aria-label={`Discuss ${solution.title}`}
                                >
                                    Discuss This Solution
                                    <ArrowUpRight size={18} />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                {/* Closing note */}
                <div className={styles.bottomNote}>
                    <p>
                        Every organization has different requirements.
                        We focus on understanding your business before
                        recommending a solution.
                    </p>
                </div>

            </div>
        </section>
    );
}
