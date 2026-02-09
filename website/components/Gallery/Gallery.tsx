'use client';

import styles from './Gallery.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

const galleryItems = [
    {
        src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Elegant Coloring',
        subtitle: 'Balayage & Highlights',
        icon: '✨'
    },
    {
        src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Precision Cuts',
        subtitle: 'Modern Styling',
        icon: '💇'
    },
    {
        src: 'https://images.unsplash.com/photo-1522337360477-3660216d12d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Bridal Beauty',
        subtitle: 'Special Occasions',
        icon: '👰'
    },
    {
        src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Nail Artistry',
        subtitle: 'Manicure & Pedicure',
        icon: '💅'
    },
    {
        src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Hair Spa',
        subtitle: 'Relaxing Treatment',
        icon: '🧖'
    },
    {
        src: 'https://images.unsplash.com/photo-1503951914875-befbb7cfafe1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Creative Styles',
        subtitle: 'Trending Looks',
        icon: '🌟'
    },
];

export default function Gallery() {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="gallery" className={styles.section} ref={elementRef}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className={styles.title}>Our Work</h2>
                    <p className={styles.subtitle}>
                        Browse our portfolio of stunning transformations
                    </p>
                </div>
                <div className={styles.grid}>
                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className={`${styles.imageWrapper} ${isVisible ? styles.visible : ''}`}
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <img
                                src={item.src}
                                alt={`${item.title} - ${item.subtitle}`}
                                className={styles.image}
                                loading="lazy"
                            />
                            <div className={styles.overlay}>
                                <span className={styles.overlayIcon}>{item.icon}</span>
                                <span className={styles.overlayText}>{item.title}</span>
                                <span className={styles.overlaySubtext}>{item.subtitle}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
