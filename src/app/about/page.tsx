
import type { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/transitions/page-transition";

import {
    ArrowRight,
    ArrowUpRight,
    Target,
    Eye,
    ShieldCheck,
    Lightbulb,
    Users,
    Handshake,
    CheckCircle2,
    Workflow,
    TrendingUp,
} from "lucide-react";

import styles from "./about.module.scss";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Discover ENFINS, our mission, vision, values and approach to enterprise software, ERP solutions and digital transformation.",
};

const coreValues = [
    {
        icon: ShieldCheck,
        title: "Integrity",
        description:
            "We value honesty, transparency and responsible decision-making in every professional engagement.",
    },
    {
        icon: Lightbulb,
        title: "Innovation",
        description:
            "We explore practical technologies and ideas that help businesses improve how they operate.",
    },
    {
        icon: Users,
        title: "Collaboration",
        description:
            "We believe successful solutions come from understanding stakeholders and working together.",
    },
    {
        icon: CheckCircle2,
        title: "Quality",
        description:
            "We emphasize thoughtful engineering, testing and dependable delivery throughout development.",
    },
    {
        icon: Handshake,
        title: "Accountability",
        description:
            "We value clear responsibilities, realistic commitments and transparent communication.",
    },
    {
        icon: TrendingUp,
        title: "Continuous Improvement",
        description:
            "We believe software and business processes should evolve as organizational needs change.",
    },
];

const approachSteps = [
    {
        number: "01",
        title: "Understand",
        description:
            "We begin by understanding business objectives, existing processes, challenges and requirements.",
    },
    {
        number: "02",
        title: "Plan",
        description:
            "We define the solution direction, technical architecture, priorities and implementation approach.",
    },
    {
        number: "03",
        title: "Build",
        description:
            "We develop solutions with attention to functionality, usability, maintainability and security.",
    },
    {
        number: "04",
        title: "Deliver",
        description:
            "We validate the solution, prepare deployment and support a structured delivery process.",
    },
    {
        number: "05",
        title: "Improve",
        description:
            "We consider future requirements, feedback and opportunities for continuous improvement.",
    },
];

export default function AboutPage() {
    return (
        <PageTransition>
            <main className={styles.aboutPage}>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.heroGlow} />

                    <div className={`container ${styles.heroContainer}`}>
                        <div className={styles.heroContent}>
                            <span className={styles.eyebrow}>
                                ABOUT ENFINS
                            </span>

                            <h1>
                                Technology That Moves{" "}
                                <span>Business Forward.</span>
                            </h1>

                            <p className={styles.heroDescription}>
                                We focus on enterprise software, ERP solutions and
                                digital transformation that help organizations
                                improve processes, connect information and build
                                better ways of working.
                            </p>

                            <div className={styles.heroActions}>
                                <Link href="/contact" className={styles.primaryButton}>
                                    Let&apos;s Talk
                                    <ArrowUpRight size={18} />
                                </Link>

                                <Link href="/services" className={styles.secondaryButton}>
                                    Explore Our Services
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>

                        <div className={styles.heroVisual} aria-hidden="true">
                            <div className={styles.visualOrb}>
                                <div className={styles.orbRing} />
                                <div className={styles.orbRingSecondary} />

                                <div className={styles.orbCenter}>
                                    <Workflow size={54} strokeWidth={1.4} />
                                    <span>ENFINS</span>
                                </div>

                                <div className={`${styles.floatingNode} ${styles.nodeOne}`}>
                                    <Target size={21} />
                                </div>

                                <div className={`${styles.floatingNode} ${styles.nodeTwo}`}>
                                    <Lightbulb size={21} />
                                </div>

                                <div className={`${styles.floatingNode} ${styles.nodeThree}`}>
                                    <TrendingUp size={21} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Introduction Section */}
                <section className={styles.introduction}>
                    <div className={`container ${styles.introductionGrid}`}>
                        <div className={styles.sectionHeading}>
                            <span className={styles.eyebrow}>
                                WHO WE ARE
                            </span>

                            <h2>
                                Technology Should Solve
                                <span> Real Business Problems.</span>
                            </h2>
                        </div>

                        <div className={styles.introductionContent}>
                            <p>
                                ENFINS is focused on helping organizations address
                                business and operational challenges through
                                technology.
                            </p>

                            <p>
                                From enterprise resource planning and financial
                                systems to custom software and digital solutions,
                                our focus is on connecting business requirements
                                with practical technology.
                            </p>

                            <p>
                                We believe successful software is not simply about
                                writing code. It is about understanding how an
                                organization works and designing solutions that
                                support its objectives.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Mission and Vision */}
                <section className={styles.missionVision}>
                    <div className={`container ${styles.missionGrid}`}>
                        <article className={styles.missionCard}>
                            <div className={styles.cardIcon}>
                                <Target size={27} />
                            </div>

                            <span className={styles.cardEyebrow}>
                                OUR MISSION
                            </span>

                            <h2>
                                Make Technology Work for Business.
                            </h2>

                            <p>
                                Our mission is to deliver practical, reliable and
                                thoughtfully designed technology solutions that
                                help organizations improve operations, make
                                informed decisions and achieve their business
                                objectives.
                            </p>
                        </article>

                        <article className={styles.visionCard}>
                            <div className={styles.cardIcon}>
                                <Eye size={27} />
                            </div>

                            <span className={styles.cardEyebrow}>
                                OUR VISION
                            </span>

                            <h2>
                                Build Better Digital Possibilities.
                            </h2>

                            <p>
                                Our vision is to contribute to a business
                                environment where organizations can use
                                technology confidently, operate efficiently and
                                adapt to changing digital requirements.
                            </p>
                        </article>
                    </div>
                </section>

                {/* Core Values */}
                <section className={styles.values}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <span className={styles.eyebrow}>
                                WHAT GUIDES US
                            </span>

                            <h2>
                                The Values Behind
                                <span> Our Work.</span>
                            </h2>

                            <p>
                                The principles that shape how we approach
                                technology, collaboration and business challenges.
                            </p>
                        </div>

                        <div className={styles.valuesGrid}>
                            {coreValues.map((AliRaza) => {
                                const Icon = AliRaza.icon;

                                return (
                                    <article
                                        className={styles.valueCard}
                                        key={AliRaza.title}
                                    >
                                        <div className={styles.valueIcon}>
                                            <Icon size={25} strokeWidth={1.8} />
                                        </div>

                                        <h3>{AliRaza.title}</h3>

                                        <p>{AliRaza.description}</p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Our Approach */}
                <section className={styles.approach}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <span className={styles.eyebrow}>
                                HOW WE WORK
                            </span>

                            <h2>
                                A Structured Approach
                                <span> to Better Solutions.</span>
                            </h2>

                            <p>
                                A clear process helps connect business requirements
                                with practical implementation.
                            </p>
                        </div>

                        <div className={styles.approachGrid}>
                            {approachSteps.map((step, index) => (
                                <article
                                    className={styles.approachCard}
                                    key={step.number}
                                >
                                    <div className={styles.approachTop}>
                                        <span className={styles.stepNumber}>
                                            {step.number}
                                        </span>

                                        {index !== approachSteps.length - 1 && (
                                            <span className={styles.stepConnector} />
                                        )}
                                    </div>

                                    <h3>{step.title}</h3>

                                    <p>{step.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className={styles.ctaSection}>
                    <div className={`container ${styles.ctaContainer}`}>
                        <div>
                            <span className={styles.ctaEyebrow}>
                                LET&apos;S MOVE FORWARD
                            </span>

                            <h2>
                                Have a Business Challenge?
                                <span> Let&apos;s Explore the Possibilities.</span>
                            </h2>

                            <p>
                                Tell us about your goals and the challenges
                                you want technology to solve.
                            </p>
                        </div>

                        <Link href="/contact" className={styles.ctaButton}>
                            Start a Conversation
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </section>
            </main>
        </PageTransition>
    );
}
