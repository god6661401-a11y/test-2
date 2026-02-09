'use client';

import Link from 'next/link';
import styles from './Services.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

const services = [
    { name: "Women's Haircut", duration: '45 min', price: 'AED 120', category: 'Hair', icon: '✂️' },
    { name: "Men's Haircut", duration: '30 min', price: 'AED 60', category: 'Hair', icon: '💈' },
    { name: 'Blow-dry & Styling', duration: '40 min', price: 'AED 90', category: 'Hair', icon: '💇' },
    { name: 'Hair Coloring', duration: '120 min', price: 'AED 350+', category: 'Color', icon: '🎨' },
    { name: 'Manicure', duration: '45 min', price: 'AED 80', category: 'Nails', icon: '💅' },
    { name: 'Facial Treatment', duration: '60 min', price: 'AED 180', category: 'Skin', icon: '✨' },
];

export default function Services() {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="services" className={styles.section} ref={elementRef}>
            <div className="container">
                <h2 className={styles.title}>Our Premium Services</h2>
                <p className={styles.subtitle}>
                    Experience luxury treatments tailored to your unique style
                </p>
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`${styles.card} ${isVisible ? styles.visible : ''}`}
                            style={{
                                transitionDelay: `${index * 0.1}s`
                            }}
                        >
                            <div className={styles.serviceHeader}>
                                <h3 className={styles.name}>{service.name}</h3>
                                <span className={styles.price}>{service.price}</span>
                            </div>
                            <div className={styles.details}>
                                <span>🕒 {service.duration}</span>
                                <span>{service.icon} {service.category}</span>
                            </div>
                            <Link href="/booking" className={styles.bookLink}>
                                Book Now
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
