import { useState } from 'react';

type Props = {
    date: string | null;
    time: string | null;
    onDateSelect: (date: string) => void;
    onTimeSelect: (time: string) => void;
};

export default function DateSelection({ date, time, onDateSelect, onTimeSelect }: Props) {
    // Generate next 14 days
    const dates = Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return {
            full: d.toISOString().split('T')[0],
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            date: d.getDate(),
            month: d.toLocaleDateString('en-US', { month: 'short' }),
        };
    });

    const timeSlots = [
        '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
        '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
        '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
        '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    ];

    return (
        <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Select Date & Time</h3>

            <h4 style={{ marginBottom: '1rem', color: '#666' }}>Available Dates</h4>
            <div style={{
                display: 'flex',
                gap: '0.5rem',
                overflowX: 'auto',
                paddingBottom: '1rem',
                marginBottom: '2rem',
                scrollbarWidth: 'thin'
            }}>
                {dates.map((d) => (
                    <button
                        key={d.full}
                        onClick={() => { onDateSelect(d.full); onTimeSelect(''); }} // Reset time on date change
                        style={{
                            flex: '0 0 auto',
                            width: '70px',
                            height: '80px',
                            border: date === d.full ? '2px solid var(--primary)' : '1px solid #ddd',
                            borderRadius: '8px',
                            background: date === d.full ? 'var(--secondary)' : 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>{d.day}</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{d.date}</span>
                    </button>
                ))}
            </div>

            {date && (
                <>
                    <h4 style={{ marginBottom: '1rem', color: '#666' }}>Available Time Slots</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.8rem' }}>
                        {timeSlots.map((t) => (
                            <button
                                key={t}
                                onClick={() => onTimeSelect(t)}
                                style={{
                                    padding: '0.6rem',
                                    border: time === t ? '2px solid var(--primary)' : '1px solid #ddd',
                                    borderRadius: '6px',
                                    background: time === t ? 'var(--secondary)' : 'white',
                                    cursor: 'pointer',
                                    fontWeight: time === t ? '600' : '400',
                                    color: time === t ? 'var(--primary)' : 'inherit',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
