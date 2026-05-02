import Header from './components/Header';
import MemberCard from './components/MemberCard';
import SectionTitle from './components/SectionTitle';

function App() {
  // 조건 4 만족
  const teamMembers=[
    {id: 1, title:"인생영화", name:"pH-1"},
    {id: 2, title:"한장의 추억", name:"COOL"},
    {id: 3, title:"Right Here", name:"Justin Bieber"},
    {id: 4, title:"Min", name:"검정치마"},
    {id: 5, title:"I'm Not the Only One", name:"Sam Smith"}
  ];

 
  return (
    <div>
      {/* 조건 1만족 */}
      <Header />
      {/* 조건 1만족 */}
      <SectionTitle text="추천 리스트" />
      <main style={{display:'flex', flexWrap:'wrap',justifyContent:'center', padding:'20px'}}>

      {/* // 조건 2,4 만족 */}
      {teamMembers.map((member)=>(
        <MemberCard
        key={member.id}
        // 조건 3만족
        title={member.title}
        name={member.name}
        />
      ))}
      </main>
    </div>
  );
}

export default App;
