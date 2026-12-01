
import {
    Search,
    ClipboardList,
    Network,
    Code2,
    ShieldCheck,
    Rocket,
    ArrowRight,
} from "lucide-react";

import styles from "./our-process.module.scss";

const processSteps = [
    {
        number: "01",
        title: "Discovery & Consultation",
        description:
            "We begin by understanding your business objectives, operational challenges, expectations, and the problems you want technology to solve.",
        icon: Search,
        label: "Understand",
    },
    {
        number: "02",
        title: "Analysis & Planning",
        description:
            "We evaluate requirements, identify priorities, define project scope, and establish a practical roadmap for implementation.",
        icon: ClipboardList,
        label: "Plan",
    },
    {
        number: "03",
        title: "Solution Architecture",
        description:
            "We design the solution structure, technical architecture, integrations, and technology approach around your requirements.",
        icon: Network,
        label: "Design",
    },
    {
        number: "04",
        title: "Development & Implementation",
        description:
            "We develop, configure, and integrate the solution while keeping the agreed business requirements and project objectives in focus.",
        icon: Code2,
        label: "Build",
    },
    {
        number: "05",
        title: "Testing & Quality Assurance",
        description:
            "We validate functionality, data integrity, performance, security, and business workflows before deployment.",
        icon: ShieldCheck,
        label: "Validate",
    },
    {
        number: "06",
        title: "Deployment & Continuous Support",
        description:
            "We help deploy the solution and support ongoing maintenance, improvements, and evolving business requirements as agreed.",
        icon: Rocket,
        label: "Deliver",
    },
];

export default function OurProcess() {
    return (
        <section
            id="our-process"
            className={styles.section}
        >
            <div className={styles.container}>

                {/* Section heading */}
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        HOW WE WORK
                    </span>

                    <h2 className={styles.heading}>
                        From Business Challenges
                        <span> to Real Solutions</span>
                    </h2>

                    <p className={styles.introduction}>
                        A structured approach helps turn business
                        requirements into practical technology solutions.
                        Our process emphasizes understanding, planning,
                        implementation, and continuous improvement.
                    </p>
                </div>

                {/* Process steps */}
                <div className={styles.processGrid}>
                    {processSteps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className={styles.processCard}
                            >
                                <div className={styles.cardTop}>
                                    <div className={styles.iconWrapper}>
                                        <Icon
                                            size={25}
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    <span className={styles.number}>
                                        {step.number}
                                    </span>
                                </div>

                                <span className={styles.stepLabel}>
                                    {step.label}
                                </span>

                                <h3 className={styles.cardTitle}>
                                    {step.title}
                                </h3>

                                <p className={styles.cardDescription}>
                                    {step.description}
                                </p>

                                {index !== processSteps.length - 1 && (
                                    <div className={styles.connector}>
                                        <ArrowRight size={17} />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                {/* Closing message */}
                <div className={styles.bottomBanner}>
                    <div>
                        <span className={styles.bannerEyebrow}>
                            LET&apos;S GET STARTED
                        </span>

                        <h3>
                            Every successful solution starts
                            with the right conversation.
                        </h3>

                        <p>
                            Tell us about your business requirements
                            and explore the right way forward.
                        </p>
                    </div>

                    <a
                        href="/contact"
                        className={styles.bannerButton}
                    >
                        Discuss Your Project
                        <ArrowRight size={18} />
                    </a>
                </div>

            </div>
        </section>
    );
}
