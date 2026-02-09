import { BookingData } from './Wizard';

type Props = {
    data: BookingData;
    onChange: (data: Partial<BookingData>) => void;
};

export default function ContactForm({ data, onChange }: Props) {
    return (
        <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Your Details</h3>
            <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '500px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => onChange({ name: e.target.value })}
                        placeholder="Jane Doe"
                        style={{
                            width: '100%',
                            padding: '0.8rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => onChange({ email: e.target.value })}
                        placeholder="jane@example.com"
                        style={{
                            width: '100%',
                            padding: '0.8rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                    <input
                        type="tel"
                        value={data.phone}
                        onChange={(e) => onChange({ phone: e.target.value })}
                        placeholder="+971 50 123 4567"
                        style={{
                            width: '100%',
                            padding: '0.8rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem'
                        }}
                    />
                </div>

                <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '6px', marginTop: '1rem' }}>
                    <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>Booking Summary</h4>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Service:</span> <strong>{data.service}</strong>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Date & Time:</span> <strong>{data.date} at {data.time}</strong>
                    </p>
                </div>
            </div>
        </div>
    );
}
