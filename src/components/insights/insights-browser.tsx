
"use client";

import {
    useEffect,
    useMemo,
    type FormEvent,
} from "react";

import {
    usePathname,
    useRouter,
    useSearchParams,
} from "next/navigation";

import Link from "next/link";

import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Clock3,
    Search,
    X,
} from "lucide-react";

import {
    insights,
    insightCategories,
} from "@/lib/insights";

import styles from "./insights-browser.module.scss";

const PAGE_SIZE = 3;

export default function InsightsBrowser() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Read filters from the browser URL.
    const query = searchParams.get("q") ?? "";
    const selectedCategory = searchParams.get("category") ?? "";
    const requestedPage = Number(searchParams.get("page") ?? "1");

    // Update URL query parameters without losing existing filters.
    function updateUrl(options: {
        q?: string;
        category?: string;
        page?: number;
    }) {
        const params = new URLSearchParams(searchParams.toString());

        if (options.q !== undefined) {
            if (options.q.trim()) {
                params.set("q", options.q.trim());
            } else {
                params.delete("q");
            }
        }

        if (options.category !== undefined) {
            if (options.category) {
                params.set("category", options.category);
            } else {
                params.delete("category");
            }
        }

        if (options.page !== undefined) {
            if (options.page > 1) {
                params.set("page", String(options.page));
            } else {
                params.delete("page");
            }
        }

        const queryString = params.toString();

        router.replace(
            queryString ? `${pathname}?${queryString}` : pathname,
            { scroll: false },
        );
    }

    // Search submission.
    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const searchQuery = String(formData.get("search") ?? "");

        updateUrl({
            q: searchQuery,
            page: 1,
        });
    }

    // Category selection.
    function handleCategoryChange(category: string) {
        updateUrl({
            category,
            page: 1,
        });
    }

    // Clear search and filters.
    function clearFilters() {
        router.replace(pathname, { scroll: false });
    }

    // Filter the article collection.
    const filteredArticles = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return insights.filter((article) => {
            const matchesSearch =
                !normalizedQuery ||
                article.title.toLowerCase().includes(normalizedQuery) ||
                article.excerpt.toLowerCase().includes(normalizedQuery) ||
                article.category.toLowerCase().includes(normalizedQuery) ||
                article.introduction.toLowerCase().includes(normalizedQuery);

            const matchesCategory =
                !selectedCategory ||
                article.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [query, selectedCategory]);

    // Calculate pagination.
    const totalArticles = filteredArticles.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalArticles / PAGE_SIZE),
    );

    const currentPage =
        Number.isInteger(requestedPage) && requestedPage >= 1
            ? Math.min(requestedPage, totalPages)
            : 1;

    // Get articles for the current page.
    const visibleArticles = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredArticles.slice(
            startIndex,
            startIndex + PAGE_SIZE,
        );
    }, [filteredArticles, currentPage]);

    const hasActiveFilters = Boolean(
        query || selectedCategory,
    );

    const firstResult =
        totalArticles === 0
            ? 0
            : (currentPage - 1) * PAGE_SIZE + 1;

    const lastResult = Math.min(
        currentPage * PAGE_SIZE,
        totalArticles,
    );

    // Correct an invalid page parameter in the URL.
    useEffect(() => {
        const pageParameter = searchParams.get("page");
        const normalizedPage = Number(pageParameter ?? "1");

        if (
            Number.isInteger(normalizedPage) &&
            normalizedPage === currentPage
        ) {
            return;
        }

        const params = new URLSearchParams(searchParams.toString());

        if (currentPage > 1) {
            params.set("page", String(currentPage));
        } else {
            params.delete("page");
        }

        const queryString = params.toString();

        router.replace(
            queryString ? `${pathname}?${queryString}` : pathname,
            { scroll: false },
        );
    }, [currentPage, pathname, router, searchParams]);

    return (
        <div className={styles.browser}>
            {/* Browser Heading */}

            <div className={styles.heading}>
                <div>
                    <span className={styles.eyebrow}>
                        KNOWLEDGE & PERSPECTIVES
                    </span>

                    <h2>Explore our latest insights</h2>

                    <p>
                        Search practical perspectives across enterprise
                        technology, databases, cloud infrastructure,
                        and software engineering.
                    </p>
                </div>
            </div>

            {/* Search */}

            <form
                className={styles.searchForm}
                onSubmit={handleSearch}
            >
                <div className={styles.searchInputWrapper}>
                    <Search size={19} />

                    <input
                        key={query}
                        type="search"
                        name="search"
                        defaultValue={query}
                        placeholder="Search articles, topics, or keywords..."
                        aria-label="Search insights"
                    />

                    {query && (
                        <button
                            type="button"
                            className={styles.clearInput}
                            onClick={() => {
                                updateUrl({
                                    q: "",
                                    page: 1,
                                });
                            }}
                            aria-label="Clear search input"
                        >
                            <X size={17} />
                        </button>
                    )}
                </div>

                <button
                    type="submit"
                    className={styles.searchButton}
                >
                    Search
                </button>
            </form>

            {/* Category Filters */}

            <div className={styles.filterSection}>
                <div className={styles.filterHeading}>
                    <h3>Browse by topic</h3>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            className={styles.clearFilters}
                            onClick={clearFilters}
                        >
                            Clear filters
                            <X size={14} />
                        </button>
                    )}
                </div>

                <div className={styles.categoryFilters}>
                    <button
                        type="button"
                        className={
                            !selectedCategory
                                ? styles.activeCategory
                                : styles.categoryButton
                        }
                        onClick={() => handleCategoryChange("")}
                        aria-pressed={!selectedCategory}
                    >
                        All topics
                    </button>

                    {insightCategories.map((category) => (
                        <button
                            type="button"
                            key={category}
                            className={
                                selectedCategory === category
                                    ? styles.activeCategory
                                    : styles.categoryButton
                            }
                            onClick={() => handleCategoryChange(category)}
                            aria-pressed={selectedCategory === category}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Information */}

            <div className={styles.resultsHeader}>
                <div>
                    <h3>
                        {hasActiveFilters
                            ? "Search results"
                            : "All articles"}
                    </h3>

                    <p>
                        {totalArticles}{" "}
                        {totalArticles === 1 ? "article" : "articles"} found
                    </p>
                </div>

                {totalArticles > 0 && (
                    <span className={styles.resultRange}>
                        Showing {firstResult}-{lastResult} of {totalArticles}
                    </span>
                )}
            </div>

            {/* Article Results */}

            {visibleArticles.length > 0 ? (
                <div className={styles.articleGrid}>
                    {visibleArticles.map((article) => (
                        <article
                            className={styles.articleCard}
                            key={article.slug}
                        >
                            <div className={styles.articleVisual}>
                                <BookOpen size={35} />
                                <span>{article.imageLabel}</span>
                            </div>

                            <div className={styles.articleBody}>
                                <span className={styles.articleCategory}>
                                    {article.category}
                                </span>

                                <h3>{article.title}</h3>

                                <p>{article.excerpt}</p>

                                <div className={styles.articleMeta}>
                                    <span>
                                        <Clock3 size={15} />
                                        {article.readingTime} min read
                                    </span>

                                    <span>{article.publishedLabel}</span>
                                </div>

                                <Link
                                    href={`/insights/${article.slug}`}
                                    className={styles.readLink}
                                >
                                    Read article
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                /* Empty Search Results */

                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        <Search size={30} />
                    </div>

                    <h3>No articles found</h3>

                    <p>
                        We couldn&apos;t find any articles matching your search.
                        Try different keywords or select another category.
                    </p>

                    <button
                        type="button"
                        onClick={clearFilters}
                        className={styles.resetButton}
                    >
                        Clear search and filters
                    </button>
                </div>
            )}

            {/* Pagination */}

            {totalArticles > PAGE_SIZE && (
                <div className={styles.pagination}>
                    <button
                        type="button"
                        className={styles.pageButton}
                        disabled={currentPage <= 1}
                        onClick={() =>
                            updateUrl({ page: currentPage - 1 })
                        }
                        aria-label="Previous page"
                    >
                        <ArrowLeft size={17} />
                        Previous
                    </button>

                    <div className={styles.pageNumbers}>
                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1,
                        ).map((page) => (
                            <button
                                type="button"
                                key={page}
                                className={
                                    currentPage === page
                                        ? styles.activePage
                                        : styles.pageNumber
                                }
                                onClick={() => updateUrl({ page })}
                                aria-label={`Go to page ${page}`}
                                aria-current={
                                    currentPage === page ? "page" : undefined
                                }
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className={styles.pageButton}
                        disabled={currentPage >= totalPages}
                        onClick={() =>
                            updateUrl({ page: currentPage + 1 })
                        }
                        aria-label="Next page"
                    >
                        Next
                        <ArrowRight size={17} />
                    </button>
                </div>
            )}
        </div>
    );
}
