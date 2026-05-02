import Header from './components/Header.jsx';
import MusicCard from './components/MusicCard.jsx';

function App() {

  return (
    <div>
      <Header />

      <div style={{ display: 'flex'}}>
      <MusicCard
        title="Green Mango"
        artist="jisokuriClub"
        cover="/images/greenmango.png"
      />

      <MusicCard
        title="work, shit, sleep"
        artist="jisokuriClub"
        cover="/images/workshitsleep.png"
      />

      <MusicCard
        title="Your Knight"
        artist="Damons year"
        cover="/images/yourknight.png"
      />

      <MusicCard
        title="snow8"
        artist="Redoor"
        cover="/images/snow8.png"
      />

      <MusicCard
        title="BIG VOID"
        artist="실리카겔"
        cover="/images/bigvoid.png"
      />
      </div>
    </div>
  )
}

export default App;
