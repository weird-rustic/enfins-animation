
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CheckCircle2,
    Clock3,
    Lightbulb,
} from "lucide-react";

import {
    insights,
    getInsightBySlug,
} from "@/lib/insights";

import styles from "./article.module.scss";

type ArticlePageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return insights.map((article) => ({
        slug: article.slug,
    }));
}

export async function generateMetadata({
    params,
}: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getInsightBySlug(slug);

    if (!article) {
        return {
            title: "Article Not Found",
        };
    }

    return {
        title: article.title,
        description: article.excerpt,
    };
}

function ArticleLoading() {
    return (
        <main className={styles.loading}>
            <div className={styles.container}>
                <p>Loading article...</p>
            </div>
        </main>
    );
}

async function ArticleContent({
    params,
}: ArticlePageProps) {
    const { slug } = await params;
    const article = getInsightBySlug(slug);

    if (!article) {
        notFound();
    }

    const relatedArticles = insights
        .filter(
            (item) =>
                item.slug !== article.slug &&
                item.category === article.category,
        )
        .slice(0, 2);

    const additionalArticles =
        relatedArticles.length > 0
            ? relatedArticles
            : insights
                .filter((item) => item.slug !== article.slug)
                .slice(0, 2);

    return (
        <main className={styles.page}>
            {/* Article Hero */}

            <section className={styles.hero}>
                <div className={styles.container}>
                    <Link
                        href="/insights"
                        className={styles.backLink}
                    >
                        <ArrowLeft size={16} />
                        Back to Insights
                    </Link>

                    <div className={styles.heroContent}>
                        <span className={styles.category}>
                            {article.category}
                        </span>

                        <h1>{article.title}</h1>

                        <p>{article.introduction}</p>

                        <div className={styles.articleMeta}>
                            <span>
                                <Clock3 size={16} />
                                {article.readingTime} min read
                            </span>

                            <span>
                                <BookOpen size={16} />
                                ENFINS Editorial
                            </span>

                            <span>{article.publishedLabel}</span>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.visualIcon}>
                            <Lightbulb size={42} />
                        </div>

                        <span>ENFINS INSIGHTS</span>

                        <strong>{article.imageLabel}</strong>

                        <div className={styles.visualDecoration}>
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}

            <section className={styles.contentSection}>
                <div className={styles.container}>
                    <div className={styles.articleLayout}>
                        <article className={styles.articleBody}>
                            <div className={styles.introduction}>
                                <span className={styles.sectionLabel}>
                                    INTRODUCTION
                                </span>

                                <p>{article.introduction}</p>
                            </div>

                            {article.sections.map((section) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className={styles.articleSection}
                                >
                                    <h2>{section.heading}</h2>

                                    {section.paragraphs.map(
                                        (paragraph, index) => (
                                            <p key={`${section.id}-paragraph-${index}`}>
                                                {paragraph}
                                            </p>
                                        ),
                                    )}

                                    {section.points && (
                                        <ul className={styles.pointsList}>
                                            {section.points.map((point) => (
                                                <li key={point}>
                                                    <CheckCircle2 size={18} />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}

                            <div className={styles.articleConclusion}>
                                <h2>Final Thoughts</h2>

                                <p>
                                    Successful technology decisions require a clear
                                    understanding of business requirements, careful
                                    planning, and continuous evaluation. Organizations
                                    should approach these initiatives with measurable
                                    objectives and a long-term perspective.
                                </p>

                                <p>
                                    The right solution is ultimately the one that
                                    addresses real operational needs while providing
                                    a reliable foundation for future growth.
                                </p>
                            </div>

                            <div className={styles.articleNotice}>
                                <BookOpen size={18} />

                                <p>
                                    This article is an educational editorial draft.
                                    Its recommendations should be evaluated against
                                    the specific requirements and environment of
                                    each organization.
                                </p>
                            </div>

                            <Link
                                href="/insights"
                                className={styles.backToInsights}
                            >
                                <ArrowLeft size={17} />
                                Explore more insights
                            </Link>
                        </article>

                        {/* Table of Contents */}

                        <aside className={styles.sidebar}>
                            <div className={styles.sidebarCard}>
                                <span className={styles.sidebarTitle}>
                                    IN THIS ARTICLE
                                </span>

                                <nav aria-label="Article table of contents">
                                    {article.sections.map((section) => (
                                        <a
                                            href={`#${section.id}`}
                                            key={section.id}
                                        >
                                            {section.heading}
                                        </a>
                                    ))}
                                </nav>
                            </div>

                            <div className={styles.sidebarCta}>
                                <div className={styles.ctaIcon}>
                                    <Lightbulb size={23} />
                                </div>

                                <h3>Need help with a technology challenge?</h3>

                                <p>
                                    Discuss your business requirements with the
                                    ENFINS team.
                                </p>

                                <Link href="/contact">
                                    Contact our team
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Related Articles */}

            <section className={styles.relatedSection}>
                <div className={styles.container}>
                    <div className={styles.relatedHeading}>
                        <div>
                            <span className={styles.sectionLabel}>
                                KEEP EXPLORING
                            </span>

                            <h2>Related insights</h2>
                        </div>

                        <Link href="/insights">
                            All insights
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.relatedGrid}>
                        {additionalArticles.map((related) => (
                            <article
                                key={related.slug}
                                className={styles.relatedCard}
                            >
                                <span>{related.category}</span>

                                <h3>{related.title}</h3>

                                <p>{related.excerpt}</p>

                                <Link href={`/insights/${related.slug}`}>
                                    Read article
                                    <ArrowRight size={16} />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function InsightArticlePage({
    params,
}: ArticlePageProps) {
    return (
        <Suspense fallback={<ArticleLoading />}>
            <ArticleContent params={params} />
        </Suspense>
    );
}
