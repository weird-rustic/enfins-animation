
import type { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/transitions/page-transition";

import {
    ArrowRight,
    ArrowUpRight,
    Blocks,
    BriefcaseBusiness,
    CheckCircle2,
    Cloud,
    Code2,
    Database,
    Globe,
    Headset,
    Layers3,
    ShieldCheck,
    Workflow,
    Users,
} from "lucide-react";

import styles from "./services.module.scss";

export const metadata: Metadata = {
    title: "Our Services",
    description:
        "Explore ENFINS services including enterprise ERP solutions, custom software development, web applications, database solutions, cloud transformation and IT consulting.",
};

const services = [
    {
        number: "01",
        icon: Blocks,
        title: "Enterprise ERP Solutions",
        description:
            "Connect business operations through enterprise resource planning solutions designed around organizational processes and requirements.",
        capabilities: [
            "ERP implementation and customization",
            "Financial and operational systems",
            "Business process automation",
            "ERP integration and reporting",
        ],
        technologies: ["Oracle", "ERP Systems", "Business Intelligence"],
    },
    {
        number: "02",
        icon: Code2,
        title: "Custom Software Development",
        description:
            "Build software around the way your organization works, from specialized business applications to integrated enterprise platforms.",
        capabilities: [
            "Custom business applications",
            "Workflow and process automation",
            "API development and integration",
            "Application modernization",
        ],
        technologies: ["TypeScript", "React", "Node.js"],
    },
    {
        number: "03",
        icon: Globe,
        title: "Web Application Development",
        description:
            "Develop responsive web applications and digital platforms that make business services and information easier to access.",
        capabilities: [
            "Business portals and dashboards",
            "Customer and employee portals",
            "Responsive web applications",
            "Full-stack application development",
        ],
        technologies: ["Next.js", "React", "Modern Web"],
    },
    {
        number: "04",
        icon: Database,
        title: "Database Solutions",
        description:
            "Design, develop and optimize database environments that support reliable information management and business applications.",
        capabilities: [
            "Database design and development",
            "SQL and PL/SQL development",
            "Performance analysis and tuning",
            "Backup and recovery planning",
        ],
        technologies: ["Oracle Database", "SQL", "PL/SQL"],
    },
    {
        number: "05",
        icon: Cloud,
        title: "Cloud & Digital Transformation",
        description:
            "Modernize business technology through cloud adoption, application improvements and practical digital transformation strategies.",
        capabilities: [
            "Cloud migration planning",
            "Application modernization",
            "Infrastructure architecture",
            "Digital workflow transformation",
        ],
        technologies: ["Cloud Platforms", "APIs", "Integration"],
    },
    {
        number: "06",
        icon: Headset,
        title: "IT Consulting & Support",
        description:
            "Make informed technology decisions with technical guidance, system analysis and structured application support.",
        capabilities: [
            "Technology consulting",
            "System analysis and architecture",
            "Technical troubleshooting",
            "Application maintenance and support",
        ],
        technologies: ["IT Strategy", "System Analysis", "Support"],
    },
];

const deliverySteps = [
    {
        number: "01",
        title: "Discover",
        description:
            "Understand your business objectives, current systems, operational challenges and expectations.",
    },
    {
        number: "02",
        title: "Design",
        description:
            "Define the solution architecture, technical approach, scope and implementation priorities.",
    },
    {
        number: "03",
        title: "Develop",
        description:
            "Build and configure the solution with attention to functionality, usability and maintainability.",
    },
    {
        number: "04",
        title: "Validate",
        description:
            "Test functionality, review requirements and address issues before deployment.",
    },
    {
        number: "05",
        title: "Deliver",
        description:
            "Prepare deployment, support the transition and identify opportunities for future improvements.",
    },
];

const engagementModels = [
    {
        icon: BriefcaseBusiness,
        title: "Project-Based Engagement",
        description:
            "A defined engagement with an agreed scope, objectives, deliverables and implementation plan.",
    },
    {
        icon: Users,
        title: "Dedicated Team",
        description:
            "A focused team arrangement to support ongoing development and evolving technical requirements.",
    },
    {
        icon: ShieldCheck,
        title: "Ongoing Support",
        description:
            "Continued technical assistance, maintenance and improvements for business applications and systems.",
    },
];

export default function ServicesPage() {
    return (
        <PageTransition>

            <main className={styles.servicesPage}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className={styles.heroGlow} />

                    <div className={`container ${styles.heroContainer}`}>
                        <div className={styles.heroContent}>
                            <span className={styles.eyebrow}>
                                WHAT WE DO
                            </span>

                            <h1>
                                Technology Solutions
                                <span> Built Around Business.</span>
                            </h1>

                            <p className={styles.heroDescription}>
                                From enterprise systems and custom applications
                                to database solutions and digital transformation,
                                ENFINS focuses on connecting technology with
                                real business requirements.
                            </p>

                            <div className={styles.heroActions}>
                                <Link
                                    href="/contact"
                                    className={styles.primaryButton}
                                >
                                    Discuss Your Project
                                    <ArrowUpRight size={18} />
                                </Link>

                                <Link
                                    href="/about"
                                    className={styles.secondaryButton}
                                >
                                    About ENFINS
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>

                        <div
                            className={styles.heroVisual}
                            aria-hidden="true"
                        >
                            <div className={styles.visualCard}>
                                <div className={styles.visualHeader}>
                                    <div className={styles.visualBrand}>
                                        <Layers3 size={22} />
                                        <span>ENFINS</span>
                                    </div>
                                    <span className={styles.visualStatus}>
                                        SOLUTION FRAMEWORK
                                    </span>
                                </div>

                                <div className={styles.visualCore}>
                                    <div className={styles.coreIcon}>
                                        <Workflow size={38} />
                                    </div>
                                    <strong>Business Technology</strong>
                                    <span>Connected solutions</span>
                                </div>

                                <div className={styles.visualGrid}>
                                    <div>
                                        <Blocks size={20} />
                                        <span>ERP</span>
                                    </div>
                                    <div>
                                        <Code2 size={20} />
                                        <span>Software</span>
                                    </div>
                                    <div>
                                        <Database size={20} />
                                        <span>Data</span>
                                    </div>
                                    <div>
                                        <Cloud size={20} />
                                        <span>Cloud</span>
                                    </div>
                                </div>

                                <div className={styles.visualFooter}>
                                    <span />
                                    Connecting business and technology
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Introduction */}
                <section className={styles.introduction}>
                    <div className={`container ${styles.introductionGrid}`}>
                        <div>
                            <span className={styles.eyebrow}>
                                OUR CAPABILITIES
                            </span>

                            <h2>
                                Technology That
                                <span> Supports Your Business.</span>
                            </h2>
                        </div>

                        <div className={styles.introductionContent}>
                            <p>
                                Every organization has different processes,
                                systems and technology requirements. Selecting
                                the right solution starts with understanding
                                those differences.
                            </p>

                            <p>
                                ENFINS brings together enterprise software,
                                application development, database expertise
                                and technology consulting to address a range
                                of business and operational needs.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className={styles.serviceSection}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <span className={styles.eyebrow}>
                                WHAT WE OFFER
                            </span>

                            <h2>
                                Our Technology
                                <span> Services.</span>
                            </h2>

                            <p>
                                Explore our service areas and discover how
                                technology can support your organization&apos;s
                                operational and strategic requirements.
                            </p>
                        </div>

                        <div className={styles.servicesGrid}>
                            {services.map((service) => {
                                const Icon = service.icon;

                                return (
                                    <article
                                        className={styles.serviceCard}
                                        key={service.number}
                                    >
                                        <div className={styles.serviceCardTop}>
                                            <div className={styles.serviceIcon}>
                                                <Icon
                                                    size={26}
                                                    strokeWidth={1.8}
                                                />
                                            </div>

                                            <span className={styles.serviceNumber}>
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3>{service.title}</h3>

                                        <p className={styles.serviceDescription}>
                                            {service.description}
                                        </p>

                                        <div className={styles.capabilities}>
                                            <h4>What we do</h4>

                                            <ul>
                                                {service.capabilities.map(
                                                    (capability) => (
                                                        <li key={capability}>
                                                            <CheckCircle2 size={16} />
                                                            <span>{capability}</span>
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>

                                        <div className={styles.technologyTags}>
                                            {service.technologies.map(
                                                (technology) => (
                                                    <span key={technology}>
                                                        {technology}
                                                    </span>
                                                ),
                                            )}
                                        </div>

                                        <Link
                                            href="/contact"
                                            className={styles.serviceLink}
                                            aria-label={`Discuss ${service.title} with ENFINS`}
                                        >
                                            Discuss this service
                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Delivery Approach */}
                <section className={styles.deliverySection}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <span className={styles.eyebrow}>
                                HOW WE DELIVER
                            </span>

                            <h2>
                                From Business Needs
                                <span> to Practical Solutions.</span>
                            </h2>

                            <p>
                                A structured delivery approach helps keep
                                requirements, implementation and validation
                                connected throughout a project.
                            </p>
                        </div>

                        <div className={styles.deliveryGrid}>
                            {deliverySteps.map((step, index) => (
                                <article
                                    className={styles.deliveryCard}
                                    key={step.number}
                                >
                                    <div className={styles.deliveryCardTop}>
                                        <span>{step.number}</span>

                                        {index !== deliverySteps.length - 1 && (
                                            <div className={styles.deliveryConnector} />
                                        )}
                                    </div>

                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Engagement Models */}
                <section className={styles.engagementSection}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <span className={styles.eyebrow}>
                                WORKING TOGETHER
                            </span>

                            <h2>
                                Engagement Models
                                <span> That Fit the Work.</span>
                            </h2>

                            <p>
                                The right engagement structure depends on
                                project scope, delivery priorities and
                                ongoing support requirements.
                            </p>
                        </div>

                        <div className={styles.engagementGrid}>
                            {engagementModels.map((model) => {
                                const Icon = model.icon;

                                return (
                                    <article
                                        className={styles.engagementCard}
                                        key={model.title}
                                    >
                                        <div className={styles.engagementIcon}>
                                            <Icon size={25} />
                                        </div>

                                        <h3>{model.title}</h3>
                                        <p>{model.description}</p>

                                        <Link href="/contact">
                                            Discuss an engagement
                                            <ArrowRight size={16} />
                                        </Link>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className={styles.ctaSection}>
                    <div className={`container ${styles.ctaContainer}`}>
                        <div>
                            <span className={styles.ctaEyebrow}>
                                LET&apos;S WORK TOGETHER
                            </span>

                            <h2>
                                Have a Technology
                                <span> Challenge to Solve?</span>
                            </h2>

                            <p>
                                Share your business requirements with ENFINS.
                                Let&apos;s explore a practical technology
                                solution for your organization.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className={styles.ctaButton}
                        >
                            Contact ENFINS
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </section>
            </main>
        </PageTransition>);
}
