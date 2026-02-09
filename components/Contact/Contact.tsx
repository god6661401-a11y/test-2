'use client';

import styles from './Contact.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

export default function Contact() {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="contact" className={styles.section} ref={elementRef}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className={styles.title}>Get In Touch</h2>
                    <p className={styles.subtitle}>
                        Visit us at our Dubai Marina location or reach out anytime
                    </p>
                </div>

                <div className={styles.grid}>
                    <div className={styles.info}>
                        <div
                            className={`${styles.detail} ${isVisible ? styles.visible : ''}`}
                            style={{ transitionDelay: '0s' }}
                        >
                            <div className={styles.icon}>📍</div>
                            <div className={styles.detailContent}>
                                <h3>Our Location</h3>
                                <p>Dubai Marina, Tower 5, Ground Floor<br />Dubai, United Arab Emirates</p>
                            </div>
                        </div>

                        <div
                            className={`${styles.detail} ${isVisible ? styles.visible : ''}`}
                            style={{ transitionDelay: '0.1s' }}
                        >
                            <div className={styles.icon}>🕒</div>
                            <div className={styles.detailContent}>
                                <h3>Working Hours</h3>
                                <p>Monday - Saturday: 10:00 AM - 9:00 PM<br />Sunday: 12:00 PM - 7:00 PM</p>
                            </div>
                        </div>

                        <div
                            className={`${styles.detail} ${isVisible ? styles.visible : ''}`}
                            style={{ transitionDelay: '0.2s' }}
                        >
                            <div className={styles.icon}>📞</div>
                            <div className={styles.detailContent}>
                                <h3>Contact Us</h3>
                                <p>
                                    <a href="tel:+971501234567">+971 50 123 4567</a><br />
                                    <a href="mailto:info@salondubai.com">info@salondubai.com</a>
                                </p>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/971501234567"
                            className={styles.whatsappBtn}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            💬 Chat on WhatsApp
                        </a>
                    </div>

                    <div className={`${styles.mapWrapper} ${isVisible ? styles.visible : ''}`}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.6!2d55.1!3d25.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDubai%20Marina!5e0!3m2!1sen!2sae!4v1600000000000!5m2!1sen!2sae"
                            allowFullScreen
                            loading="lazy"
                            title="Salon Dubai Location"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
