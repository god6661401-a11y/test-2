'use client';

import { useState, useEffect } from 'react';
import styles from './PromoBanner.module.css';

export default function PromoBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if banner was dismissed in this session
        const dismissed = sessionStorage.getItem('promoBannerDismissed');
        if (!dismissed) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        sessionStorage.setItem('promoBannerDismissed', 'true');
    };

    if (!isVisible) return null;

    return (
        <div className={styles.banner}>
            <div className={styles.content}>
                <span className={styles.emoji}>✨</span>
                <span className={styles.text}>
                    <strong>Grand Opening Special!</strong> Get 20% off your first visit. Use code: <code>WELCOME20</code>
                </span>
            </div>
            <button
                className={styles.close}
                onClick={handleDismiss}
                aria-label="Dismiss banner"
            >
                ✕
            </button>
        </div>
    );
}
