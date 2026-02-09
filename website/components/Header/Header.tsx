'use client';

import Link from 'next/link';
import styles from './Header.module.css';
import { useEffect, useState } from 'react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Link href="/" className={styles.logo}>
                    SALON DUBAI
                </Link>
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="#services" className={styles.navLink}>Services</Link>
                    <Link href="#about" className={styles.navLink}>About</Link>
                    <Link href="#gallery" className={styles.navLink}>Gallery</Link>
                    <Link href="#contact" className={styles.navLink}>Contact</Link>
                </nav>
                <Link href="/booking" className={styles.bookBtn}>
                    Book Now
                </Link>
            </div>
        </header>
    );
}
