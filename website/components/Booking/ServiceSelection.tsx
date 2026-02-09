import styles from './Wizard.module.css';

const services = [
    { id: 'cut-women', name: 'Women’s Haircut', price: 'AED 120', duration: '45 min' },
    { id: 'cut-men', name: 'Men’s Haircut', price: 'AED 60', duration: '30 min' },
    { id: 'style', name: 'Blow-dry & Styling', price: 'AED 90', duration: '40 min' },
    { id: 'color', name: 'Hair Coloring', price: 'AED 350+', duration: '120 min' },
    { id: 'manicure', name: 'Manicure', price: 'AED 80', duration: '45 min' },
];

type Props = {
    selected: string | null;
    onSelect: (id: string) => void;
};

export default function ServiceSelection({ selected, onSelect }: Props) {
    return (
        <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Select a Service</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {services.map((s) => (
                    <div
                        key={s.id}
                        onClick={() => onSelect(s.name)}
                        style={{
                            padding: '1rem',
                            border: selected === s.name ? '2px solid var(--primary)' : '1px solid #eee',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            backgroundColor: selected === s.name ? 'var(--secondary)' : 'white'
                        }}
                    >
                        <div>
                            <div style={{ fontWeight: '600' }}>{s.name}</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>{s.duration}</div>
                        </div>
                        <div style={{ fontWeight: '700', color: 'var(--accent)' }}>{s.price}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
