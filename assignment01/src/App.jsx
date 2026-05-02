import Header from './components/Header';
import MusicCard from './components/MusicCard';
import NovelCard from './components/NovelCard';
import './components/font.css';


function App() {
  const musicList = [
    { id: 1, image: 'https://i.scdn.co/image/ab67616d0000b273e661c05b66f93ae82583cafa', music: 'Like 1999', artist: 'Valey' },
    { id: 2, image: 'https://i.scdn.co/image/ab67616d0000b2734e31e0d38b89b8fb239d4fbf', music: 'Kiss You', artist: 'One Direction' },
    { id: 3, image: 'https://i.scdn.co/image/ab67616d00001e020a9da20d19736efd1cea101c', music: '이세계밤', artist: '새빛' },
    { id: 4, image: 'https://i.scdn.co/image/ab67616d0000b273598f97c45eee469199fd0733', music: 'LETTER', artist: '유다빈밴드' },
    { id: 5, image: 'https://i.scdn.co/image/ab67616d0000b2737b3f424ded00625d52ad507c', music: 'Not Enough', artist: "SHE'S" },
    { id: 6, image: 'https://i.scdn.co/image/ab67616d0000b273498aac8e9100e59a99b03460', music: 'Late Night', artist: 'CRAVITY' },
  ];
  const novelList = [
    { id: 1, image: 'https://contents.kyobobook.co.kr/sih/fit-in/458x0/pdt/9791193024485.jpg', novel: '마지막 증명', author: '이하진', rating: '4.7', excerpt: '이토록 짧은 찰나를 스쳐 가는 우리에게도, 이렇게 마음을 전할 기회를 주는 이 우주는 참 너그럽네요.' },
    { id: 2, image: 'https://contents.kyobobook.co.kr/sih/fit-in/458x0/pdt/9791190090643.jpg', novel: '블랙박스와의 인터뷰', author: '김혜윤', rating: '4.8', excerpt: '나는 이 감각을 알고 있다. \n나는 아주 단단한 무언가를 부수고 있다. \n이건 아주 커다란 용기가 필요한 일이다. \n내가 처음으로 사이보그들의 이야기를 들어야 한다고 말했던 순간처럼.' },
    { id: 3, image: 'https://contents.kyobobook.co.kr/sih/fit-in/400x0/pdt/9791193078235.jpg', novel: '우리의 손이 닿는 거리', author: '장민', rating: '4.5', excerpt: '그러니 부디 더 넓혀나가렴. 우주의 끝을 향해 가자. (중략) 우리의 손이 닿는 거리는 끝이 없을 테니까. 우리의 발이 딛는 공간은 끝이 없을 테니까.' },
    { id: 4, image: 'https://contents.kyobobook.co.kr/sih/fit-in/400x0/pdt/9791190090537.jpg', novel: '스펙트럼', author: '김초엽', rating: '4.3', excerpt: '그때 네 번쨰 루이가 희진을 보며 입가를 일그러뜨렸다. 희진은 그것이 미소임을 알았고, 그래서 마주 웃어주었다.' },
  ];

  return (
    <div style={{
      backgroundColor: '#e3e5e7',
    }}>
      <Header />

      <main>
        <h1 style={{
          textAlign: 'center',
          margin: '50px 0',
          color: '#323042',
          fontFamily: '"Bebas Neue"',
          fontSize: '40px',
        }}>Novels</h1>
        {/* 책 */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-evenly',
        }}>
          {novelList.map((member) =>
            <NovelCard
              key={member.id}
              image={member.image}
              novel={member.novel}
              author={member.author}
              rating={member.rating}
              excerpt={member.excerpt}
            />
          )}
        </div>
        <h1 style={{
          textAlign: 'center',
          margin: '50px 0',
          color: '#323042',
          fontFamily: '"Bebas Neue"',
          fontSize: '40px',
        }}>Musics</h1>
        {/* 음악 */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-evenly',
        }}>
          {musicList.map((member) =>
            <MusicCard
              key={member.id}
              image={member.image}
              music={member.music}
              artist={member.artist}
            />
          )}
        </div>
      </main>
    </div >
  )
}

export default App;

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
