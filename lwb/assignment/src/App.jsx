import Header from './components/Header.jsx';
import MusicCard from './components/MusicCard.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const musicList = [
    {
      id: 1,
      title: "Green Mango",
      artist: "jisokuriClub",
      cover: "/images/greenmango.png"
    },

    {
      id: 2,
      title: "work, shit, sleep",
      artist: "jisokuriClub",
      cover: "/images/workshitsleep.png"
    },

    {
      id: 3,
      title: "Your Knight",
      artist: "Damons year",
      cover: "/images/yourknight.png"
    },

    {
      id: 4,
      title: "snow8",
      artist: "Redoor",
      cover: "/images/snow8.png"
    },

    {
      id: 5,
      title: "BIG VOID",
      artist: "실리카겔",
      cover: "/images/bigvoid.png"
    }
  ];

  return (
    <div>
      <Header />

      <div style={{ display: 'flex' }}>
        {musicList.map((music) => (
          <MusicCard 
            key={music.id}
            title={music.title}
            artist={music.artist}
            cover={music.cover}
            />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App;
