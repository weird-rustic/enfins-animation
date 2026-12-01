
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Layers3,
    Network,
    Target,
    Workflow,
} from "lucide-react";

import {
    getIndustryBySlug,
    industries,
} from "@/lib/industries";

import styles from "./industry-detail.module.scss";

type IndustryPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return industries.map((industry) => ({
        slug: industry.slug,
    }));
}

export async function generateMetadata({
    params,
}: IndustryPageProps): Promise<Metadata> {
    const { slug } = await params;
    const industry = getIndustryBySlug(slug);

    if (!industry) {
        return {
            title: "Industry Not Found",
        };
    }

    return {
        title: industry.name,
        description: industry.description,
    };
}

export default function IndustryDetailPage({
    params,
}: IndustryPageProps) {
    return (
        <Suspense
            fallback={
                <main aria-busy="true" aria-live="polite">
                    <p>Loading industry details...</p>
                </main>
            }
        >
            <IndustryDetailContent params={params} />
        </Suspense>
    );
}
async function IndustryDetailContent({
    params,
}: IndustryPageProps) {
    const { slug } = await params;
    const industry = getIndustryBySlug(slug);

    if (!industry) {
        notFound();
    }

    return (
        <main className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroGlow} />

                <div className={styles.container}>
                    <div className={styles.breadcrumb}>
                        <Link href="/">Home</Link>
                        <span>/</span>
                        <Link href="/industries">Industries</Link>
                        <span>/</span>
                        <span>{industry.name}</span>
                    </div>

                    <div className={styles.heroContent}>
                        <span className={styles.eyebrow}>
                            {industry.eyebrow}
                        </span>

                        <h1>{industry.headline}</h1>

                        <p>{industry.description}</p>

                        <div className={styles.heroActions}>
                            <Link
                                href="/contact"
                                className={styles.primaryButton}
                            >
                                Discuss your requirements
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/industries"
                                className={styles.secondaryButton}
                            >
                                Explore all industries
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroBottom}>
                        <div>
                            <span>INDUSTRY</span>
                            <strong>{industry.name}</strong>
                        </div>

                        <div>
                            <span>APPROACH</span>
                            <strong>Business-led technology</strong>
                        </div>

                        <div>
                            <span>FOCUS</span>
                            <strong>Connected operations</strong>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className={styles.introduction}>
                <div className={styles.container}>
                    <div className={styles.introGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                UNDERSTANDING YOUR INDUSTRY
                            </span>

                            <h2>
                                Technology should support the way your
                                organization operates.
                            </h2>
                        </div>

                        <div className={styles.introContent}>
                            <p>{industry.introduction}</p>

                            <p>
                                The right solution depends on your existing
                                systems, business processes, information
                                requirements and organizational objectives.
                                That is why understanding the operating
                                environment comes before selecting technology.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Challenges */}
            <section className={styles.challengesSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.sectionEyebrow}>
                            BUSINESS CHALLENGES
                        </span>

                        <h2>
                            Operational challenges that deserve a structured
                            technology approach.
                        </h2>

                        <p>
                            Every organization has its own operating
                            environment. These are common areas where better
                            information systems and connected workflows can
                            make a difference.
                        </p>
                    </div>

                    <div className={styles.challengeGrid}>
                        {industry.challenges.map((challenge, index) => (
                            <article
                                key={challenge.title}
                                className={styles.challengeCard}
                            >
                                <span className={styles.cardNumber}>
                                    0{index + 1}
                                </span>

                                <div className={styles.challengeIcon}>
                                    <Target size={23} strokeWidth={1.7} />
                                </div>

                                <h3>{challenge.title}</h3>

                                <p>{challenge.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions */}
            <section className={styles.solutionsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.sectionEyebrow}>
                            TECHNOLOGY SOLUTIONS
                        </span>

                        <h2>
                            Practical solutions aligned with business
                            requirements.
                        </h2>

                        <p>
                            Explore solution areas that can be adapted to your
                            organization&apos;s processes, systems and objectives.
                        </p>
                    </div>

                    <div className={styles.solutionGrid}>
                        {industry.solutions.map((solution, index) => (
                            <article
                                key={solution.title}
                                className={styles.solutionCard}
                            >
                                <div className={styles.solutionHeader}>
                                    <div className={styles.solutionIcon}>
                                        <Layers3
                                            size={24}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    <span>0{index + 1}</span>
                                </div>

                                <h3>{solution.title}</h3>

                                <p>{solution.description}</p>

                                <div className={styles.solutionCapabilities}>
                                    <span>KEY AREAS</span>

                                    <ul>
                                        {solution.capabilities.map(
                                            (capability) => (
                                                <li key={capability}>
                                                    <CheckCircle2 size={15} />
                                                    {capability}
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capabilities */}
            <section className={styles.capabilitiesSection}>
                <div className={styles.container}>
                    <div className={styles.capabilitiesGrid}>
                        <div className={styles.capabilitiesIntro}>
                            <span className={styles.sectionEyebrow}>
                                OUR TECHNOLOGY CAPABILITIES
                            </span>

                            <h2>
                                The technical foundation behind your business
                                solutions.
                            </h2>

                            <p>
                                Different projects require different
                                combinations of technologies. We focus on
                                selecting capabilities that support the
                                required business functionality and technical
                                environment.
                            </p>
                        </div>

                        <div className={styles.capabilityList}>
                            {industry.capabilities.map(
                                (capability, index) => (
                                    <div
                                        key={capability}
                                        className={styles.capabilityItem}
                                    >
                                        <span>
                                            0{index + 1}
                                        </span>

                                        <strong>{capability}</strong>

                                        <ArrowUpRight size={17} />
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Integration */}
            <section className={styles.integrationSection}>
                <div className={styles.container}>
                    <div className={styles.integrationGrid}>
                        <div className={styles.integrationIntro}>
                            <span className={styles.sectionEyebrow}>
                                CONNECTED SYSTEMS
                            </span>

                            <h2>
                                Technology works better when information can
                                move between systems.
                            </h2>

                            <p>
                                Integration opportunities depend on the
                                organization&apos;s existing architecture,
                                application interfaces, data structures and
                                security requirements.
                            </p>
                        </div>

                        <div className={styles.integrationPanel}>
                            <div className={styles.integrationPanelHeader}>
                                <Network size={22} />
                                <span>INTEGRATION AREAS</span>
                            </div>

                            <ul>
                                {industry.integrations.map((integration) => (
                                    <li key={integration}>
                                        <CheckCircle2 size={17} />
                                        <span>{integration}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Outcomes */}
            <section className={styles.outcomesSection}>
                <div className={styles.container}>
                    <div className={styles.outcomesGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                BUSINESS OBJECTIVES
                            </span>

                            <h2>
                                Technology decisions should connect to
                                measurable business objectives.
                            </h2>

                            <p>
                                The expected benefits of a solution should be
                                defined against the organization&apos;s actual
                                requirements and reviewed during implementation.
                            </p>
                        </div>

                        <div className={styles.outcomesList}>
                            {industry.outcomes.map((outcome) => (
                                <div
                                    key={outcome}
                                    className={styles.outcomeItem}
                                >
                                    <CheckCircle2 size={19} />
                                    <span>{outcome}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Delivery */}
            <section className={styles.deliverySection}>
                <div className={styles.container}>
                    <div className={styles.deliveryHeading}>
                        <span className={styles.sectionEyebrow}>
                            HOW WE APPROACH DELIVERY
                        </span>

                        <h2>
                            A structured path from requirements to
                            implementation.
                        </h2>
                    </div>

                    <div className={styles.deliverySteps}>
                        <article>
                            <span>01</span>
                            <Workflow size={23} />
                            <h3>Discovery</h3>
                            <p>
                                Understand business objectives, users and
                                existing operational processes.
                            </p>
                        </article>

                        <article>
                            <span>02</span>
                            <Target size={23} />
                            <h3>Solution design</h3>
                            <p>
                                Define requirements, architecture and
                                implementation priorities.
                            </p>
                        </article>

                        <article>
                            <span>03</span>
                            <Layers3 size={23} />
                            <h3>Development</h3>
                            <p>
                                Build and integrate applications around the
                                agreed solution scope.
                            </p>
                        </article>

                        <article>
                            <span>04</span>
                            <CheckCircle2 size={23} />
                            <h3>Testing and delivery</h3>
                            <p>
                                Validate functionality and support the
                                deployment process.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <div className={styles.ctaCard}>
                        <span className={styles.sectionEyebrow}>
                            LET&apos;S DISCUSS YOUR REQUIREMENTS
                        </span>

                        <h2>{industry.closingTitle}</h2>

                        <p>{industry.closingDescription}</p>

                        <Link
                            href="/contact"
                            className={styles.primaryButton}
                        >
                            Contact ENFINS
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
