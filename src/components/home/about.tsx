
import Link from "next/link";

import {
    Target,
    Eye,
    Lightbulb,
    Blocks,
    Rocket,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";

import styles from "./about.module.scss";

const values = [
    {
        title: "Business First",
        description:
            "We begin by understanding business objectives before recommending technology.",
        icon: Target,
    },
    {
        title: "Innovation",
        description:
            "We explore modern technologies to create practical and sustainable solutions.",
        icon: Lightbulb,
    },
    {
        title: "Collaboration",
        description:
            "We believe successful technology outcomes come from strong partnerships.",
        icon: Blocks,
    },
    {
        title: "Continuous Improvement",
        description:
            "We focus on solutions that can evolve as business requirements change.",
        icon: Rocket,
    },
];

const approach = [
    "Understand business requirements",
    "Design practical technology solutions",
    "Deliver with a structured implementation approach",
    "Support continuous improvement",
];

export default function About() {
    return (
        <section
            id="about"
            className={styles.about}
            aria-labelledby="about-heading"
        >
            <div className={styles.container}>
                <div className={styles.mainGrid}>
                    <div className={styles.visual}>
                        <div className={styles.visualContent}>
                            <span className={styles.visualEyebrow}>
                                OUR TECHNOLOGY PHILOSOPHY
                            </span>

                            <h3>
                                Technology should simplify business, not complicate it.
                            </h3>

                            <p>
                                We believe the best solutions combine technical
                                excellence with a clear understanding of business needs.
                            </p>
                        </div>

                        <div className={styles.visualDecoration}>
                            <div className={`${styles.orbit} ${styles.orbitOne}`} />
                            <div className={`${styles.orbit} ${styles.orbitTwo}`} />

                            <div className={styles.centerIcon}>
                                <Blocks size={48} strokeWidth={1.5} />
                            </div>
                        </div>

                        <span className={styles.visualLabel}>
                            BUSINESS + TECHNOLOGY
                        </span>
                    </div>

                    <div className={styles.content}>
                        <span className={styles.eyebrow}>
                            ABOUT ENFINS
                        </span>

                        <h2 id="about-heading">
                            We turn complex technology challenges into business
                            opportunities.
                        </h2>

                        <p className={styles.introduction}>
                            ENFINS focuses on helping organizations modernize
                            operations, improve efficiency and adopt technology
                            that supports their business objectives.
                        </p>

                        <p className={styles.description}>
                            From enterprise systems and custom software to cloud
                            solutions and data analytics, our approach starts with
                            understanding the problem and identifying the right
                            technology to solve it.
                        </p>

                        <div className={styles.approach}>
                            {approach.map((item) => (
                                <div key={item} className={styles.approachItem}>
                                    <CheckCircle2 size={19} />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            className={styles.learnMore}
                        >
                            Learn more about ENFINS
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>

                <div className={styles.missionVision}>
                    <article className={styles.statement}>
                        <div className={styles.statementIcon}>
                            <Target size={26} />
                        </div>

                        <div>
                            <span>OUR MISSION</span>

                            <h3>
                                Deliver technology that creates meaningful business
                                value.
                            </h3>

                            <p>
                                We aim to develop practical, reliable and scalable
                                solutions that help organizations achieve their
                                operational and strategic goals.
                            </p>
                        </div>
                    </article>

                    <article className={styles.statement}>
                        <div className={styles.statementIcon}>
                            <Eye size={26} />
                        </div>

                        <div>
                            <span>OUR VISION</span>

                            <h3>
                                Build a smarter and more connected digital future.
                            </h3>

                            <p>
                                We aspire to help businesses embrace technology,
                                improve their capabilities and adapt confidently
                                to a changing digital landscape.
                            </p>
                        </div>
                    </article>
                </div>

                <div className={styles.valuesSection}>
                    <div className={styles.valuesHeading}>
                        <span className={styles.eyebrow}>
                            WHAT GUIDES US
                        </span>

                        <h2>Our core values</h2>

                        <p>
                            The principles that shape how we approach technology,
                            solve problems and work with businesses.
                        </p>
                    </div>

                    <div className={styles.valuesGrid}>
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <article
                                    key={value.title}
                                    className={styles.valueCard}
                                >
                                    <div className={styles.valueIcon}>
                                        <Icon size={24} />
                                    </div>

                                    <h3>{value.title}</h3>

                                    <p>{value.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
