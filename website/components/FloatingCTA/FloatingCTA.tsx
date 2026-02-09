'use client';

import { useState } from 'react';
import styles from './FloatingCTA.module.css';

export default function FloatingCTA() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.container}>
            {isOpen && (
                <div className={styles.menu}>
                    <a
                        href="https://wa.me/971501234567"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.menuItem}
                        aria-label="Chat on WhatsApp"
                    >
                        <span className={styles.icon}>💬</span>
                        <span>WhatsApp</span>
                    </a>
                    <a
                        href="tel:+971501234567"
                        className={styles.menuItem}
                        aria-label="Call us"
                    >
                        <span className={styles.icon}>📞</span>
                        <span>Call Now</span>
                    </a>
                </div>
            )}
            <button
                className={styles.bookBtn}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Book Appointment"
            >
                <span className={styles.btnIcon}>{isOpen ? '✕' : '📅'}</span>
                <span className={styles.btnText}>{isOpen ? 'Close' : 'Book Now'}</span>
            </button>
        </div>
    );
}
