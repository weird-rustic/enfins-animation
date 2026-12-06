import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    BriefcaseBusiness,
    MessageSquare,
} from "lucide-react";
import styles from "./contact.module.scss";
import PageTransition from "@/components/transitions/page-transition";

export const metadata = {
    title: "Contact",
    description:
        "Connect with ENFINS to discuss your business technology requirements.",
};

export default function ContactPage() {
    return (
        <PageTransition>
            <main className={styles.page}>
                <div className={styles.container}>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={17} />
                        Back to homepage
                    </Link>

                    <section className={styles.hero}>
                        <span className={styles.eyebrow}>
                            LET&apos;S CONNECT
                        </span>

                        <h1>
                            Let&apos;s discuss your
                            <span> next big idea.</span>
                        </h1>

                        <p className={styles.introduction}>
                            Whether you are exploring enterprise software, modernizing
                            existing systems, or planning a new digital solution,
                            start by understanding your business requirements.
                        </p>
                    </section>

                    <section className={styles.options}>
                        <article className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <BriefcaseBusiness size={25} />
                            </div>

                            <h2>Discuss a project</h2>

                            <p>
                                Explore software development, ERP solutions,
                                integrations, and digital transformation requirements.
                            </p>

                            <Link href="/#services" className={styles.cardLink}>
                                Explore our services
                                <ArrowRight size={17} />
                            </Link>
                        </article>

                        <article className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <MessageSquare size={25} />
                            </div>

                            <h2>Explore ENFINS</h2>

                            <p>
                                Learn about our approach to technology,
                                business solutions, and enterprise systems.
                            </p>

                            <Link href="/#about" className={styles.cardLink}>
                                About ENFINS
                                <ArrowRight size={17} />
                            </Link>
                        </article>
                    </section>

                    <div className={styles.notice}>
                        <p>
                            Direct contact details and a working inquiry form will
                            be added when the company&apos;s official contact channels
                            are finalized.
                        </p>
                    </div>
                </div>
            </main>
        </PageTransition>);
}