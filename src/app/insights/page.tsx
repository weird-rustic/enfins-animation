
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import InsightsBrowser from "@/components/insights/insights-browser";
import { featuredInsight } from "@/lib/insights";

import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Clock3,
    Layers3,
    Lightbulb,
    Search,
} from "lucide-react";

import styles from "./insights.module.scss";

export const metadata: Metadata = {
    title: "Insights",
    description:
        "Explore ENFINS insights on ERP systems, Oracle databases, digital transformation, cloud infrastructure, and software engineering.",
};

export default function InsightsPage() {
    const featured = featuredInsight;

    return (
        <main className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroBackground} />

                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <span className={styles.eyebrow}>
                            <BookOpen size={15} />
                            ENFINS KNOWLEDGE HUB
                        </span>

                        <h1>
                            Ideas that move
                            <span> businesses forward.</span>
                        </h1>

                        <p>
                            Practical perspectives on enterprise technology,
                            databases, software engineering, and digital
                            transformation.
                        </p>

                        <div className={styles.heroActions}>
                            <a
                                href="#latest"
                                className={styles.primaryButton}
                            >
                                Explore insights
                                <ArrowRight size={17} />
                            </a>

                            <Link
                                href="/contact"
                                className={styles.secondaryButton}
                            >
                                Talk to our team
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.visualCard}>
                            <div className={styles.visualIcon}>
                                <Lightbulb size={30} />
                            </div>

                            <span>THINK. BUILD. TRANSFORM.</span>

                            <strong>
                                Technology knowledge
                                <br />
                                for business decisions.
                            </strong>

                            <div className={styles.visualLines}>
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>

                        <div className={styles.floatingBadge}>
                            <Search size={17} />
                            <span>Explore new perspectives</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Insight */}
            {featured && (
                <section className={styles.featuredSection}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeading}>
                            <div>
                                <span className={styles.sectionEyebrow}>
                                    EDITOR&apos;S PICK
                                </span>

                                <h2>Featured insight</h2>
                            </div>
                        </div>

                        <article className={styles.featuredCard}>
                            <div className={styles.featuredVisual}>
                                <div className={styles.featuredVisualContent}>
                                    <Layers3 size={48} />

                                    <span>ENTERPRISE TECHNOLOGY</span>

                                    <strong>
                                        Systems. Processes. Possibilities.
                                    </strong>
                                </div>
                            </div>

                            <div className={styles.featuredContent}>
                                <span className={styles.articleCategory}>
                                    {featured.category}
                                </span>

                                <h3>{featured.title}</h3>

                                <p>{featured.excerpt}</p>

                                <div className={styles.articleMeta}>
                                    <span>
                                        <Clock3 size={15} />
                                        {featured.readingTime} min read
                                    </span>

                                    <span>
                                        {featured.publishedLabel}
                                    </span>
                                </div>

                                <Link
                                    href={`/insights/${featured.slug}`}
                                    className={styles.readLink}
                                >
                                    Read article
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </article>
                    </div>
                </section>
            )}

            {/* Interactive Insights Browser */}
            <section
                className={styles.latestSection}
                id="latest"
            >
                <div className={styles.container}>
                    <Suspense
                        fallback={
                            <p>Loading insights...</p>
                        }
                    >
                        <InsightsBrowser />
                    </Suspense>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className={styles.newsletterSection}>
                <div className={styles.container}>
                    <div className={styles.newsletterCard}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                STAY INFORMED
                            </span>

                            <h2>
                                Keep up with the
                                <span>
                                    {" "}evolving world of technology.
                                </span>
                            </h2>

                            <p>
                                Discover practical perspectives on enterprise
                                systems, databases, and software innovation.
                            </p>
                        </div>

                        <div className={styles.newsletterAction}>
                            <span>
                                <BookOpen size={19} />
                                ENFINS Insights
                            </span>

                            <Link
                                href="/contact"
                                className={styles.primaryButton}
                            >
                                Connect with us
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className={styles.closingSection}>
                <div className={styles.container}>
                    <span className={styles.sectionEyebrow}>
                        HAVE A TECHNOLOGY CHALLENGE?
                    </span>

                    <h2>
                        Let&apos;s turn your ideas into
                        <span> practical solutions.</span>
                    </h2>

                    <p>
                        Discuss your business requirements with the ENFINS team.
                    </p>

                    <Link
                        href="/contact"
                        className={styles.primaryButton}
                    >
                        Start a conversation
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
