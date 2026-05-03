import Header from './components/Header.jsx';
import MusicCard from './components/MusicCard.jsx';
import Footer from './components/Footer.jsx';

import greenmango from './assets/greenmango.png';
import workshitsleep from './assets/workshitsleep.png';
import yourknight from './assets/yourknight.png';
import snow8 from './assets/snow8.png';
import bigvoid from './assets/bigvoid.png';

function App() {
  const musicList = [
    {
      id: 1,
      title: "Green Mango",
      artist: "jisokuriClub",
      cover: greenmango
    },

    {
      id: 2,
      title: "work, shit, sleep",
      artist: "jisokuriClub",
      cover: workshitsleep
    },

    {
      id: 3,
      title: "Your Knight",
      artist: "Damons year",
      cover: yourknight
    },

    {
      id: 4,
      title: "snow8",
      artist: "Redoor",
      cover: snow8
    },

    {
      id: 5,
      title: "BIG VOID",
      artist: "실리카겔",
      cover: bigvoid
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
