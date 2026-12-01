import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Layers3,
    Target,
    Workflow,
} from "lucide-react";

import { portfolioProjects } from "@/lib/portfolio";
import {
    caseStudies,
    getCaseStudyBySlug,
} from "@/lib/case-studies";

import styles from "./case-study.module.scss";

type CaseStudyPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

// Generate the six predefined routes.
export function generateStaticParams() {
    return caseStudies.map((caseStudy) => ({
        slug: caseStudy.slug,
    }));
}

// Generate unique metadata for each case study.
export async function generateMetadata({
    params,
}: CaseStudyPageProps): Promise<Metadata> {
    const { slug } = await params;

    const project = portfolioProjects.find(
        (item) => item.id === slug
    );

    const caseStudy = getCaseStudyBySlug(slug);

    if (!project || !caseStudy) {
        return {
            title: "Case Study Not Found",
        };
    }

    return {
        title: project.title,
        description: project.description,
    };
}

// Synchronous route component.
export default function CaseStudyPage({
    params,
}: CaseStudyPageProps) {
    return (
        <Suspense
            fallback={
                <main
                    className={styles.loading}
                    aria-busy="true"
                    aria-live="polite"
                >
                    <p>Loading case study...</p>
                </main>
            }
        >
            <CaseStudyContent params={params} />
        </Suspense>
    );
}

// URL-dependent work happens inside this child component.
async function CaseStudyContent({
    params,
}: CaseStudyPageProps) {
    const { slug } = await params;

    const caseStudy = getCaseStudyBySlug(slug);

    const project = portfolioProjects.find(
        (item) => item.id === slug
    );

    if (!caseStudy || !project) {
        notFound();
    }

    const relatedProjects = portfolioProjects.filter(
        (item) => item.id !== project.id
    );

    return (
        <main className={styles.caseStudyPage}>

            {/* HERO */}
            <section className={styles.hero}>
                <div className={styles.container}>

                    <Link
                        href="/portfolio"
                        className={styles.backLink}
                    >
                        <ArrowLeft size={17} />
                        Back to Portfolio
                    </Link>

                    <div className={styles.heroContent}>
                        <span className={styles.eyebrow}>
                            {project.category}
                        </span>

                        <span className={styles.conceptLabel}>
                            Illustrative Solution Concept
                        </span>

                        <h1>{project.title}</h1>

                        <p>{project.description}</p>

                        <div className={styles.heroActions}>
                            <Link
                                href="/contact"
                                className={styles.primaryButton}
                            >
                                Discuss a Similar Project
                                <ArrowRight size={18} />
                            </Link>

                            <a
                                href="#solution-overview"
                                className={styles.secondaryButton}
                            >
                                Explore the Solution
                            </a>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.visualOrb} />

                        <div className={styles.visualCard}>
                            <div className={styles.visualHeader}>
                                <span />
                                <span />
                                <span />
                            </div>

                            <div className={styles.visualBody}>
                                <div className={styles.visualIcon}>
                                    <Layers3 size={34} />
                                </div>

                                <div className={styles.visualLine} />
                                <div className={styles.visualLineShort} />

                                <div className={styles.visualBlocks}>
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className={styles.visualBottom}>
                                    <span />
                                    <span />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* BUSINESS CONTEXT */}
            <section
                id="solution-overview"
                className={styles.contextSection}
            >
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            BUSINESS CONTEXT
                        </span>

                        <h2>
                            Understanding the
                            <span> Business Challenge</span>
                        </h2>
                    </div>

                    <div className={styles.contextGrid}>
                        <div className={styles.contextText}>
                            <p>{caseStudy.businessContext}</p>
                        </div>

                        <div className={styles.challengeCard}>
                            <div className={styles.cardIcon}>
                                <Target size={27} />
                            </div>

                            <h3>Project Objectives</h3>

                            <ul>
                                {caseStudy.objectives.map(
                                    (objective) => (
                                        <li key={objective}>
                                            <CheckCircle2 size={18} />
                                            <span>{objective}</span>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROPOSED SOLUTION */}
            <section className={styles.solutionSection}>
                <div className={styles.container}>
                    <div className={styles.solutionGrid}>
                        <div>
                            <span className={styles.eyebrow}>
                                PROPOSED SOLUTION
                            </span>

                            <h2>
                                A Structured Approach to
                                <span> Solving the Problem</span>
                            </h2>
                        </div>

                        <p>{caseStudy.proposedApproach}</p>
                    </div>
                </div>
            </section>

            {/* ARCHITECTURE */}
            <section className={styles.architectureSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            TECHNICAL ARCHITECTURE
                        </span>

                        <h2>
                            The Technology
                            <span> Behind the Solution</span>
                        </h2>

                        <p>
                            A conceptual view of the technical building
                            blocks required to support the proposed solution.
                        </p>
                    </div>

                    <div className={styles.architectureGrid}>
                        {caseStudy.architecture.map(
                            (component, index) => (
                                <article
                                    key={component}
                                    className={styles.architectureCard}
                                >
                                    <span className={styles.architectureNumber}>
                                        0{index + 1}
                                    </span>

                                    <div className={styles.architectureIcon}>
                                        <Layers3 size={24} />
                                    </div>

                                    <h3>{component}</h3>
                                </article>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* CORE CAPABILITIES */}
            <section className={styles.capabilitiesSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            SOLUTION CAPABILITIES
                        </span>

                        <h2>
                            Core Functional
                            <span> Capabilities</span>
                        </h2>
                    </div>

                    <div className={styles.capabilitiesGrid}>
                        {caseStudy.capabilities.map(
                            (capability, index) => (
                                <article
                                    key={capability.title}
                                    className={styles.capabilityCard}
                                >
                                    <span className={styles.capabilityNumber}>
                                        0{index + 1}
                                    </span>

                                    <h3>{capability.title}</h3>

                                    <p>{capability.description}</p>
                                </article>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* IMPLEMENTATION APPROACH */}
            <section className={styles.implementationSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            DELIVERY APPROACH
                        </span>

                        <h2>
                            From Concept to
                            <span> Implementation</span>
                        </h2>

                        <p>
                            A structured implementation process helps
                            maintain alignment between business objectives,
                            technical architecture, and delivery requirements.
                        </p>
                    </div>

                    <div className={styles.timeline}>
                        {caseStudy.implementationPhases.map(
                            (phase, index) => (
                                <article
                                    key={phase.title}
                                    className={styles.timelineItem}
                                >
                                    <div className={styles.timelineMarker}>
                                        {index + 1}
                                    </div>

                                    <div className={styles.timelineContent}>
                                        <span>
                                            PHASE 0{index + 1}
                                        </span>

                                        <h3>{phase.title}</h3>

                                        <p>{phase.description}</p>
                                    </div>
                                </article>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* EXPECTED BENEFITS */}
            <section className={styles.benefitsSection}>
                <div className={styles.container}>
                    <div className={styles.benefitsGrid}>
                        <div>
                            <span className={styles.eyebrow}>
                                EXPECTED BUSINESS BENEFITS
                            </span>

                            <h2>
                                Designed to Create
                                <span> Business Value</span>
                            </h2>

                            <p>
                                The proposed solution is intended to
                                support the following business outcomes.
                                Actual results depend on implementation,
                                adoption, and organizational requirements.
                            </p>
                        </div>

                        <div className={styles.benefitsList}>
                            {caseStudy.expectedBenefits.map(
                                (benefit) => (
                                    <div
                                        key={benefit}
                                        className={styles.benefitItem}
                                    >
                                        <CheckCircle2 size={20} />
                                        <span>{benefit}</span>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNOLOGIES */}
            <section className={styles.technologySection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.eyebrow}>
                            TECHNOLOGY STACK
                        </span>

                        <h2>
                            Technologies and
                            <span> Engineering Capabilities</span>
                        </h2>
                    </div>

                    <div className={styles.technologyList}>
                        {project.technologies.map(
                            (technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <div className={styles.ctaContent}>
                        <div className={styles.ctaIcon}>
                            <Workflow size={30} />
                        </div>

                        <span className={styles.eyebrow}>
                            LET&apos;S DISCUSS YOUR REQUIREMENTS
                        </span>

                        <h2>
                            Have a Similar Business Challenge?
                        </h2>

                        <p>
                            Every organization has different requirements.
                            Let&apos;s discuss your objectives and explore
                            a solution that fits your business.
                        </p>

                        <Link
                            href="/contact"
                            className={styles.primaryButton}
                        >
                            Contact ENFINS
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* RELATED SOLUTIONS */}
            <section className={styles.relatedSection}>
                <div className={styles.container}>
                    <div className={styles.relatedHeading}>
                        <div>
                            <span className={styles.eyebrow}>
                                EXPLORE MORE
                            </span>

                            <h2>Related Solution Concepts</h2>
                        </div>

                        <Link href="/portfolio">
                            View All Solutions
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className={styles.relatedGrid}>
                        {relatedProjects.slice(0, 3).map(
                            (relatedProject) => (
                                <Link
                                    key={relatedProject.id}
                                    href={`/portfolio/${relatedProject.id}`}
                                    className={styles.relatedCard}
                                >
                                    <span>
                                        {relatedProject.category}
                                    </span>

                                    <h3>{relatedProject.title}</h3>

                                    <p>{relatedProject.description}</p>

                                    <ArrowUpRight size={20} />
                                </Link>
                            )
                        )}
                    </div>
                </div>
            </section>

        </main>
    );
}