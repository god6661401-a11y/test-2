'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

type Booking = {
    id: string;
    service: string;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    status: string;
    createdAt: string;
};

export default function AdminPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    const fetchBookings = async () => {
        try {
            const { supabase } = await import('@/lib/supabase');
            const { data, error } = await supabase
                .from('bookings')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) {
                setBookings(data);
            }
        } catch (error) {
            console.error('Failed to fetch bookings', error);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchBookings();
        }
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert('Invalid password');
        }
    };

    if (!isAuthenticated) {
        return (
            <main>
                <Header />
                <div className="container" style={{ padding: '4rem 0', minHeight: '60vh', display: 'flex', justifyContent: 'center' }}>
                    <form onSubmit={handleLogin} style={{ maxWidth: '300px', width: '100%', textAlign: 'center' }}>
                        <h2 style={{ marginBottom: '1rem' }}>Admin Login</h2>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password (admin123)"
                            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
                    </form>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main>
            <Header />
            <div className="container" style={{ padding: '4rem 0', minHeight: '60vh' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ color: 'var(--primary)' }}>Booking Dashboard</h1>
                    <button onClick={fetchBookings} className="btn" style={{ border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                        Refresh
                    </button>
                </div>

                <div style={{ overflowX: 'auto', background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                        <thead style={{ background: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                            <tr>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Date/Time</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Service</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Contact</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.length === 0 ? (
                                <tr>
                                    <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                        No bookings found.
                                    </td>
                                </tr>
                            ) : (
                                bookings.map((booking) => (
                                    <tr key={booking.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ fontWeight: 500 }}>{booking.date}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#666' }}>{booking.time}</div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{booking.name}</td>
                                        <td style={{ padding: '1rem' }}>{booking.service}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <div>{booking.email}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#666' }}>{booking.phone}</div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                background: '#e6fffa',
                                                color: '#006d77',
                                                padding: '0.25rem 0.5rem',
                                                borderRadius: '4px',
                                                fontSize: '0.85rem',
                                                fontWeight: 600
                                            }}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </main>
    );
}
