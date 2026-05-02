import Header from './components/Header';
import SongCard from './components/SongCard';
import Footer from './components/Footer';

function App() {
  const songs = [
    { id: 1, title: "언제라도 어디에서라도", artist: "정승환" },
    { id: 2, title: "사과 하나를 그려", artist: "소란" },
    { id: 3, title: "Ready, Get Set Go", artist: "페퍼톤스" },
    { id: 4, title: "조용히 완전히 영원히", artist: "너드 커넥션" },
    { id: 5, title: "새봄의 노래", artist: "도영" },
    { id: 6, title: "시간과 흔적", artist: "하현상" }
  ];

  return (
    <div>
      <Header />

      <main
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: '20px',
          gap: '20px'
        }}
      >
        {songs.map((song) => (
          <SongCard
            key={song.id}
            title={song.title}
            artist={song.artist}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;