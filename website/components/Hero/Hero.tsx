'use client';

import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            {/* Animated background */}
            <div className={styles.background}></div>
            <div className={styles.overlay}></div>

            {/* Decorative elements */}
            <div className={styles.decorativeCircle}></div>
            <div className={styles.decorativeCircle}></div>
            <div className={styles.decorativeCircle}></div>

            <div className="container">
                <div className={styles.content}>
                    <span className={styles.badge}>✨ Dubai's Premier Salon Experience</span>

                    <h1 className={styles.title}>
                        Your Dream Look <span className={styles.titleAccent}>Awaits</span>
                    </h1>

                    <p className={styles.subtitle}>
                        Experience luxury hair styling, coloring, and beauty treatments
                        crafted by award-winning stylists in the heart of Dubai Marina.
                    </p>

                    <div className={styles.ctaWrapper}>
                        <Link href="/booking" className={`${styles.cta} ${styles.ctaPrimary}`}>
                            Book Appointment
                            <span>→</span>
                        </Link>
                        <Link href="#services" className={`${styles.cta} ${styles.ctaSecondary}`}>
                            View Services
                        </Link>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <div className={styles.statValue}>10+</div>
                            <div className={styles.statLabel}>Years of Excellence</div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statValue}>5,000+</div>
                            <div className={styles.statLabel}>Happy Clients</div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statValue}>4.9</div>
                            <div className={styles.statLabel}>Google Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
