import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    Clock3,
    Lightbulb,
    Newspaper,
} from "lucide-react";

import styles from "./insights.module.scss";

const articles = [
    {
        category: "ERP & Enterprise",
        date: "November 2026",
        readTime: "6 min read",
        title: "How ERP Systems Help Businesses Make Better Decisions",
        description:
            "Discover how integrated enterprise systems connect business operations, improve visibility, and support more informed decisions.",
        icon: Lightbulb,
        slug: "erp-systems-business-decisions",
    },
    {
        category: "Digital Transformation",
        date: "November 2026",
        readTime: "5 min read",
        title: "From Manual Processes to Intelligent Automation",
        description:
            "Explore how workflow automation can reduce repetitive tasks, improve operational consistency, and give teams more time to focus on meaningful work.",
        icon: ArrowRight,
        slug: "manual-processes-intelligent-automation",
    },
    {
        category: "Software Development",
        date: "November 2026",
        readTime: "7 min read",
        title: "Building Scalable Software for Growing Businesses",
        description:
            "Understand the architectural decisions that help software applications remain reliable, maintainable, and ready for future growth.",
        icon: Newspaper,
        slug: "building-scalable-business-software",
    },
];

export default function Insights() {
    return (
        <section
            id="insights"
            className={styles.insights}
            aria-labelledby="insights-heading"
        >
            <div className="container">
                <div className={styles.sectionHeader}>
                    <div className={styles.headingContent}>
                        <span className={styles.eyebrow}>
                            KNOWLEDGE & PERSPECTIVES
                        </span>

                        <h2 id="insights-heading" className={styles.heading}>
                            Insights That Move
                            <span> Businesses Forward.</span>
                        </h2>

                        <p className={styles.description}>
                            Explore practical perspectives on enterprise technology,
                            digital transformation, software development, and the
                            ideas shaping modern businesses.
                        </p>
                    </div>

                    <Link href="/insights" className={styles.viewAllButton}>
                        Explore All Insights
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

                <div className={styles.articlesGrid}>
                    {articles.map((article) => {
                        const ArticleIcon = article.icon;

                        return (
                            <article
                                key={article.slug}
                                className={styles.articleCard}
                            >
                                <div className={styles.articleTop}>
                                    <div className={styles.articleIcon}>
                                        <ArticleIcon size={25} />
                                    </div>

                                    <span className={styles.category}>
                                        {article.category}
                                    </span>
                                </div>

                                <div className={styles.articleContent}>
                                    <div className={styles.articleMeta}>
                                        <span>
                                            <CalendarDays size={14} />
                                            {article.date}
                                        </span>

                                        <span>
                                            <Clock3 size={14} />
                                            {article.readTime}
                                        </span>
                                    </div>

                                    <h3 className={styles.articleTitle}>
                                        {article.title}
                                    </h3>

                                    <p className={styles.articleDescription}>
                                        {article.description}
                                    </p>

                                    <Link
                                        href={`/insights/${article.slug}`}
                                        className={styles.readMore}
                                        aria-label={`Read more: ${article.title}`}
                                    >
                                        Read Article
                                        <ArrowRight size={17} />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottomNote}>
                    <span>
                        <Newspaper size={17} />
                        Knowledge is the foundation of better decisions.
                    </span>
                </div>
            </div>
        </section>
    );
}