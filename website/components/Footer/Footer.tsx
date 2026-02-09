'use client';

import Link from 'next/link';
import styles from './Footer.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

export default function Footer() {
    const { elementRef, isVisible } = useIntersectionObserver();

    return (
        <footer className={styles.footer} ref={elementRef}>
            <div className="container">
                <div className={styles.grid}>
                    <div
                        className={`${styles.column} ${isVisible ? styles.visible : ''}`}
                        style={{ transitionDelay: '0s' }}
                    >
                        <h3>Salon Dubai</h3>
                        <p className={styles.link}>
                            Your premier destination for luxury hair and beauty services in Dubai.
                        </p>
                    </div>
                    <div
                        className={`${styles.column} ${isVisible ? styles.visible : ''}`}
                        style={{ transitionDelay: '0.1s' }}
                    >
                        <h3>Quick Links</h3>
                        <Link href="#services" className={styles.link}>Services</Link>
                        <Link href="#about" className={styles.link}>About Us</Link>
                        <Link href="#gallery" className={styles.link}>Gallery</Link>
                        <Link href="/booking" className={styles.link}>Book Appointment</Link>
                    </div>
                    <div
                        className={`${styles.column} ${isVisible ? styles.visible : ''}`}
                        style={{ transitionDelay: '0.2s' }}
                    >
                        <h3>Contact Us</h3>
                        <p className={styles.link}>📍 Dubai Marina, Dubai, UAE</p>
                        <p className={styles.link}>📞 +971 50 123 4567</p>
                        <p className={styles.link}>✉️ info@salondubai.com</p>
                    </div>
                </div>
                <div className={`${styles.copyright} ${isVisible ? styles.visible : ''}`}>
                    &copy; {new Date().getFullYear()} Salon Dubai. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
