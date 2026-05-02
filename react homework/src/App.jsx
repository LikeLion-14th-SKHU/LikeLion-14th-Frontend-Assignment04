import Header from './components/Header';
import Footer from './components/Footer';
import RecommendCard from './components/Recommend';
import { RECOMMENDLIST } from './data/recommendation';

function App() {
  return (
    <div className="container">
      <Header title="이학준의 영화소개" />
      
      <main>
        <section className="cardlist">
          {RECOMMENDLIST.map((item) => (
              <RecommendCard key={item.id} item={item} /> 
            ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;