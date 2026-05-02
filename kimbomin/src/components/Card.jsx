// 조건1,2,3
function Card({ title, sub, description, tag }) {
    return (
        <div style={{
            border: '1px solid #b2dfdb',
            borderRadius: '8px',
            padding: '20px',
            margin: '10px',
            width: '250px',
            boxShadow: '0 4px 6px rgba(0,150,136,0.15)',
            backgroundColor: '#f9fffe'
        }}>
            <h2>{title}</h2>
            <h4 style={{ color: '#26a69a', margin: '5px 0' }}>{sub}</h4>
            <p style={{ color: '#555', fontSize: '14px', margin: '8px 0' }}>{description}</p>
            <span style={{
                backgroundColor: '#e0f2f1',
                color: '#00897b',
                padding: '3px 8px',
                borderRadius: '12px',
                fontSize: '12px'
            }}>{tag}</span>
        </div>
    );
}

export default Card;
