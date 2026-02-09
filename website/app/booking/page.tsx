import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Wizard from '@/components/Booking/Wizard';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Book Appointment | Salon Dubai',
    description: 'Schedule your hair and beauty treatments online.',
};


export default function BookingPage() {
    return (
        <main>
            <Header />
            <div className="container" style={{ padding: '4rem 0', minHeight: '60vh' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>Book Your Appointment</h1>
                <Wizard />
            </div>
            <Footer />
        </main>
    );
}
