'use client';

import styles from './About.module.css';
import { useIntersectionObserver } from '@/lib/useIntersectionObserver';

const team = [
    {
        name: 'Sarah Johnson',
        role: 'Senior Stylist',
        specialty: 'Creative Cuts',
        bio: 'With over 10 years of experience, Sarah specializes in creative cuts and color transformations.',
        initials: 'SJ',
    },
    {
        name: 'Michael Chen',
        role: 'Color Specialist',
        specialty: 'Balayage Expert',
        bio: 'Michael is our expert in balayage and color correction, bringing vibrant life to your hair.',
        initials: 'MC',
    },
    {
        name: 'Elena Rodriguez',
        role: 'Nail Artist',
        specialty: 'Nail Art',
        bio: 'Elena creates stunning nail art and ensures your hands and feet look their absolute best.',
        initials: 'ER',
    },
];

export default function About() {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="about" className={styles.section} ref={elementRef}>
            {/* Decorative backgrounds */}
            <div className={styles.bgDecor}></div>
            <div className={styles.bgDecor}></div>

            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className={styles.title}>Meet Our Team</h2>
                    <p className={styles.subtitle}>
                        A team of dedicated professionals passionate about bringing out your best look
                    </p>
                </div>

                <div className={styles.grid}>
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className={`${styles.card} ${isVisible ? styles.visible : ''}`}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className={styles.avatarWrapper}>
                                <div className={styles.avatar}>
                                    {member.initials}
                                </div>
                                <span className={styles.badge}>{member.specialty}</span>
                            </div>
                            <h3 className={styles.name}>{member.name}</h3>
                            <p className={styles.role}>{member.role}</p>
                            <p className={styles.bio}>{member.bio}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
