import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    Boxes,
    Cloud,
    Code2,
    Database,
    Layers3,
    LayoutDashboard,
    Workflow,
} from "lucide-react";

import {
    portfolioProjects,
} from "@/lib/portfolio";

import styles from "./portfolio.module.scss";

export const metadata: Metadata = {
    title: "Portfolio",
    description:
        "Explore ENFINS solution concepts across enterprise software, ERP systems, web applications, workflow automation, and data analytics.",
};

const iconMap = {
    erp: Boxes,
    portal: LayoutDashboard,
    automation: Workflow,
    analytics: Layers3,
    database: Database,
    cloud: Cloud,
};

const deliveryCapabilities = [
    {
        icon: Code2,
        title: "Custom Development",
        description:
            "Purpose-built applications aligned with business requirements and operational workflows.",
    },
    {
        icon: Database,
        title: "Database Engineering",
        description:
            "Structured data architecture, database development, optimization, and integration.",
    },
    {
        icon: Workflow,
        title: "Process Automation",
        description:
            "Automated business workflows that improve consistency and reduce manual effort.",
    },
];

export default function PortfolioPage() {
    const featuredProjects = portfolioProjects.filter(
        (project) => project.featured
    );

    const otherProjects = portfolioProjects.filter(
        (project) => !project.featured
    );

    return (
        <main className={styles.portfolioPage}>

            {/* HERO SECTION */}
            <section className={styles.hero}>
                <div className={styles.heroBackground} />

                <div className={styles.container}>
                    <div className={styles.heroContent}>

                        <span className={styles.eyebrow}>
                            OUR PORTFOLIO
                        </span>

                        <h1>
                            Technology Solutions
                            <span> Built Around Business Needs.</span>
                        </h1>

                        <p>
                            Explore our solution concepts across enterprise
                            systems, custom applications, workflow automation,
                            and data-driven business platforms.
                        </p>

                        <div className={styles.heroActions}>
                            <a
                                href="#featured-projects"
                                className={styles.primaryButton}
                            >
                                Explore Solutions
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                href="/contact"
                                className={styles.secondaryButton}
                            >
                                Discuss Your Project
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>

                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.visualOrb} />

                        <div className={styles.visualCard}>
                            <div className={styles.visualCardHeader}>
                                <span />
                                <span />
                                <span />
                            </div>

                            <div className={styles.visualCardContent}>
                                <div className={styles.visualIcon}>
                                    <Layers3 size={30} />
                                </div>

                                <div className={styles.visualLines}>
                                    <span />
                                    <span />
                                </div>

                                <div className={styles.visualGrid}>
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className={styles.visualFooter}>
                                    <span />
                                    <span />
                                </div>
                            </div>
                        </div>

                        <div className={styles.floatingBadge}>
                            <Database size={18} />
                            <span>Integrated Solutions</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className={styles.introduction}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            WHAT WE BUILD
                        </span>

                        <h2>
                            Turning Business Challenges
                            <span> Into Technology Solutions</span>
                        </h2>

                        <p>
                            Every organization has different operational
                            requirements. Our approach focuses on understanding
                            those requirements and designing solutions that
                            support real business processes.
                        </p>
                    </div>
                </div>
            </section>

            {/* FEATURED PROJECTS */}
            <section
                id="featured-projects"
                className={styles.featuredSection}
            >
                <div className={styles.container}>

                    <div className={styles.sectionTop}>
                        <div>
                            <span className={styles.eyebrow}>
                                FEATURED SOLUTION CONCEPTS
                            </span>

                            <h2>Explore Our Solutions</h2>
                        </div>

                        <p>
                            Illustrative solution concepts demonstrating
                            our technical capabilities and approach.
                        </p>
                    </div>

                    <div className={styles.projectGrid}>
                        {featuredProjects.map((project, index) => {
                            const Icon = iconMap[project.icon];

                            return (
                                <article
                                    key={project.id}
                                    className={styles.projectCard}
                                >
                                    <div className={styles.projectVisual}>
                                        <div className={styles.projectNumber}>
                                            0{index + 1}
                                        </div>

                                        <div className={styles.projectIcon}>
                                            <Icon size={38} />
                                        </div>

                                        <span className={styles.projectType}>
                                            {project.category}
                                        </span>
                                    </div>

                                    <div className={styles.projectContent}>
                                        <span className={styles.conceptLabel}>
                                            Solution Concept
                                        </span>

                                        <h3>{project.title}</h3>

                                        <p>{project.description}</p>

                                        <div className={styles.technologyList}>
                                            {project.technologies.map(
                                                (technology) => (
                                                    <span key={technology}>
                                                        {technology}
                                                    </span>
                                                )
                                            )}
                                        </div>

                                        <div className={styles.projectDetails}>
                                            <div>
                                                <strong>Business challenge</strong>
                                                <p>{project.challenge}</p>
                                            </div>

                                            <div>
                                                <strong>Proposed solution</strong>
                                                <p>{project.solution}</p>
                                            </div>
                                        </div>

                                        <Link
                                            href={`/portfolio/${project.id}`}
                                            className={styles.projectLink}
                                        >
                                            Explore Case Study
                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* OTHER CAPABILITIES */}
            <section className={styles.otherSection}>
                <div className={styles.container}>

                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            MORE SOLUTION AREAS
                        </span>

                        <h2>
                            Technology for
                            <span> Growing Businesses</span>
                        </h2>
                    </div>

                    <div className={styles.otherGrid}>
                        {otherProjects.map((project) => {
                            const Icon = iconMap[project.icon];

                            return (
                                <article
                                    key={project.id}
                                    className={styles.otherCard}
                                >
                                    <div className={styles.otherIcon}>
                                        <Icon size={25} />
                                    </div>

                                    <span className={styles.conceptLabel}>
                                        Solution Concept
                                    </span>

                                    <h3>{project.title}</h3>

                                    <p>{project.description}</p>

                                    <div className={styles.technologyList}>
                                        {project.technologies.map(
                                            (technology) => (
                                                <span key={technology}>
                                                    {technology}
                                                </span>
                                            )
                                        )}
                                    </div>
                                    <Link
                                        href={`/portfolio/${project.id}`}
                                        className={styles.projectLink}
                                    >
                                        Explore Case Study
                                        <ArrowUpRight size={17} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DELIVERY CAPABILITIES */}
            <section className={styles.capabilitiesSection}>
                <div className={styles.container}>

                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            OUR TECHNICAL APPROACH
                        </span>

                        <h2>
                            More Than Just
                            <span> Software Development</span>
                        </h2>

                        <p>
                            We consider the complete technology lifecycle,
                            from initial requirements and architecture
                            through implementation and ongoing improvement.
                        </p>
                    </div>

                    <div className={styles.capabilityGrid}>
                        {deliveryCapabilities.map((capability) => {
                            const Icon = capability.icon;

                            return (
                                <article
                                    key={capability.title}
                                    className={styles.capabilityCard}
                                >
                                    <div className={styles.capabilityIcon}>
                                        <Icon size={26} />
                                    </div>

                                    <h3>{capability.title}</h3>

                                    <p>{capability.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <div className={styles.ctaContent}>
                        <span className={styles.eyebrow}>
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h2>
                            Let&apos;s Build Something
                            <span> That Moves Your Business Forward.</span>
                        </h2>

                        <p>
                            Tell us about your business requirements.
                            We will help you explore the right technology
                            approach for your project.
                        </p>

                        <Link
                            href="/contact"
                            className={styles.primaryButton}
                        >
                            Start a Conversation
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}