import Card from './Card';

// 조건1, 조건3
function Section({ title, items, subKey }) {
    return (
        <section style={{ padding: '30px 20px' }}>
            <h2 style={{ borderLeft: '4px solid #ff7710', paddingLeft: '10px' }}>{title}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '16px' }}>
                {/* 조건4, 조건2 */}
                {items.map((item) => (
                    // 조건3
                    <Card
                        key={item.id}
                        title={item.title}
                        sub={item[subKey]}
                        description={item.description}
                        tag={item.genre}
                    />
                ))}
            </div>
        </section>
    );
}

export default Section;
