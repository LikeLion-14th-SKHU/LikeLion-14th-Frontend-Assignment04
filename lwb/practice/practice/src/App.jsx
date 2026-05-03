import Header from './components/Header.jsx';
import MemberCard from './components/MemberCard.jsx';

function App() {
  const teamMembers = [
    {
      id: 1,
      name: '이우빈',
      role: '아기사자',
    }
  ];

  return (
    <div>
      <Header />

      <main style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '20px' }}>
        {teamMembers.map((member) => (
          <MemberCard key={member.id} name={member.name} role={member.role} />
        ))}
      </main>
    </div>
  );
}

export default App;
