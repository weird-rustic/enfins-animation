
import Link from "next/link";

import Navbar from "@/components/navigation/navbar";
import styles from "./header.module.scss";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.brand} aria-label="ENFINS home">
                    <span className={styles.brandMark}>E</span>

                    <span className={styles.brandText}>
                        ENFINS
                        <span>ENTERPRISE TECHNOLOGY</span>
                    </span>
                </Link>

                <Navbar />
            </div>
        </header>
    );
}
