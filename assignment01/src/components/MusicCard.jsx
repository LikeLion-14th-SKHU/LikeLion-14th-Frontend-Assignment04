import { FaBackward, FaForward, FaPauseCircle } from "react-icons/fa";
import { FaRepeat, FaShuffle } from "react-icons/fa6";
import './font.css';

export default function MusicCard({ id, image, music, artist }) {
    return (
        <div style={{
            // border: '1px solid black',
            background: 'white',
            display: 'flex',
            padding: '30px',
            margin: '0 40px 60px 40px',
            width: '330px',
            height: '180px',
            boxSizing: 'border-box',
            borderRadius: '20px',
            boxShadow: '0 3px 7px #8C8A7D, 0 4px 20px #323042'
        }}>
            <img style={{
                width: '120px',
                height: '120px',
                borderRadius: '15px',
            }} src={image} />
            <div style={{
                marginLeft: '20px',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: '"Paperozi"',
            }}>
                <h3 style={{
                    margin: '5px',
                }}>{music}</h3>
                <h4 style={{
                    margin: '5px',
                }}>{artist}</h4>
                <div style={{
                    width: '130px',
                    display: 'flex',
                    justifyContent: 'space-around',
                    marginTop: 'auto',
                    padding: '5px 0'
                }}>
                    <FaShuffle /><FaBackward /><FaPauseCircle /><FaForward /><FaRepeat />
                </div>
            </div>
        </div >
    )
}