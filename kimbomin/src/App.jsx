import Header from './components/Header';
import Section from './components/Section';
import { movies, music, books } from './data/recommendations';

// 조건5
function App() {
    return (
        <div>
            {/* 조건2, 조건3, 조건4 */}
            <Header />
            <main>
                <Section title="영화 추천" items={movies} subKey="director" />
                <Section title="음악 추천" items={music} subKey="artist" />
                <Section title="책 추천" items={books} subKey="author" />
            </main>
        </div>
    );
}

export default App;
