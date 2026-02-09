'use client';

import { useState } from 'react';
import styles from './Wizard.module.css';
import ServiceSelection from './ServiceSelection';
import DateSelection from './DateSelection';
import ContactForm from './ContactForm';

export type BookingData = {
    service: string | null;
    date: string | null;
    time: string | null;
    name: string;
    email: string;
    phone: string;
};

const steps = ['Service', 'Date & Time', 'Details', 'Confirmation'];

export default function Wizard() {
    const [step, setStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingData, setBookingData] = useState<BookingData>({
        service: null,
        date: null,
        time: null,
        name: '',
        email: '',
        phone: '',
    });

    const updateData = (data: Partial<BookingData>) => {
        setBookingData(prev => ({ ...prev, ...data }));
    };

    const nextStep = async () => {
        if (step === 2) {
            setIsSubmitting(true);
            try {
                // Using Supabase directly on the client for static export compatibility
                const { supabase } = await import('@/lib/supabase');

                const { error } = await supabase
                    .from('bookings')
                    .insert([{
                        service: bookingData.service,
                        date: bookingData.date,
                        time: bookingData.time,
                        name: bookingData.name,
                        email: bookingData.email,
                        phone: bookingData.phone,
                        status: 'confirmed'
                    }]);

                if (!error) {
                    setStep(3);
                } else {
                    console.error('Supabase error:', error);
                    alert('Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Submission error:', error);
                alert('Failed to submit booking');
            } finally {
                setIsSubmitting(false);
            }
        } else {
            setStep(prev => Math.min(prev + 1, steps.length - 1));
        }
    };
    const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

    const isStepValid = () => {
        if (step === 0) return !!bookingData.service;
        if (step === 1) return !!bookingData.date && !!bookingData.time;
        if (step === 2) return !!bookingData.name && !!bookingData.email && !!bookingData.phone;
        return true;
    };

    return (
        <div className={styles.wizard}>
            <div className={styles.steps}>
                {steps.map((s, i) => (
                    <div key={i} className={`${styles.step} ${i <= step ? styles.active : ''}`}>
                        {i + 1}. {s}
                    </div>
                ))}
            </div>

            <div className={styles.content}>
                {step === 0 && <ServiceSelection selected={bookingData.service} onSelect={(s) => updateData({ service: s })} />}
                {step === 1 && <DateSelection
                    date={bookingData.date}
                    time={bookingData.time}
                    onDateSelect={(d) => updateData({ date: d })}
                    onTimeSelect={(t) => updateData({ time: t })}
                />}
                {step === 2 && <ContactForm data={bookingData} onChange={updateData} />}
                {step === 3 && (
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Booking Confirmed!</h3>
                        <p>Thank you, {bookingData.name}.</p>
                        <p>Your appointment for <strong>{bookingData.service}</strong> is scheduled for:</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '1rem 0' }}>
                            {bookingData.date} at {bookingData.time}
                        </p>
                        <p>We have sent a confirmation to {bookingData.email}.</p>
                    </div>
                )}
            </div>

            {step < 3 && (
                <div className={styles.navigation}>
                    <button
                        className={styles.btnBack}
                        onClick={prevStep}
                        disabled={step === 0 || isSubmitting}
                        style={{ visibility: step === 0 ? 'hidden' : 'visible' }}
                    >
                        Back
                    </button>
                    <button
                        className={styles.btnNext}
                        onClick={nextStep}
                        disabled={!isStepValid() || isSubmitting}
                    >
                        {isSubmitting ? 'Booking...' : (step === 2 ? 'Confirm Booking' : 'Next')}
                    </button>
                </div>
            )}
        </div>
    );
}
