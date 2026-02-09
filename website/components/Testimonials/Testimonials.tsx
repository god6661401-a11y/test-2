'use client';

import { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

const testimonials = [
    {
        text: "The best salon experience I've ever had in Dubai! The staff is incredibly professional and the results were stunning. I've finally found my go-to salon.",
        author: "Fatima Al-Sayed",
        role: "Regular Client",
        rating: 5
    },
    {
        text: "Absolutely love my new hair color. Sarah is a genius! Highly recommend for anyone looking for a fresh, modern look.",
        author: "Jessica Williams",
        role: "New Client",
        rating: 5
    },
    {
        text: "Clean, modern, and relaxing atmosphere. The manicure service was top-notch. Will definitely be coming back!",
        author: "Priya Patel",
        role: "VIP Member",
        rating: 5
    }
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const handleNext = () => {
        setCurrent(prev => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className={styles.section} ref={elementRef}>
            <div className={`container ${styles.revealWrapper} ${isVisible ? styles.visible : ''}`}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.title}>What Our Clients Say</h2>
                </div>

                <div className={styles.carousel}>
                    <button
                        className={`${styles.navArrow} ${styles.prev}`}
                        onClick={handlePrev}
                        aria-label="Previous"
                    >
                        ←
                    </button>

                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className={`${styles.slide} ${index === current ? styles.active : ''}`}
                        >
                            <div className={styles.card}>
                                <div className={styles.stars}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={`${styles.star} ${star > item.rating ? styles.starEmpty : ''}`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                <p className={styles.quote}>"{item.text}"</p>
                                <div className={styles.authorInfo}>
                                    <div className={styles.avatar}>
                                        {item.author.charAt(0)}
                                    </div>
                                    <div className={styles.authorDetails}>
                                        <p className={styles.author}>{item.author}</p>
                                        <p className={styles.authorRole}>{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        className={`${styles.navArrow} ${styles.next}`}
                        onClick={handleNext}
                        aria-label="Next"
                    >
                        →
                    </button>
                </div>

                <div className={styles.dots}>
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === current ? styles.active : ''}`}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
