import { FaStar } from "react-icons/fa";
import { BiSolidQuoteAltLeft, BiSolidQuoteAltRight } from "react-icons/bi";

export default function NovelCard({ id, image, novel, author, rating, excerpt }) {
    return (
        <div style={{
            // border: '1px solid black',
            background: 'white',
            display: 'flex',
            padding: '25px',
            margin: '0 60px 100px 60px',
            width: '450px',
            height: '260px',
            boxSizing: 'border-box',
            borderRadius: '20px',
            boxShadow: '0 3px 7px #8C8A7D, 0 4px 20px #323042',
        }}>
            <img style={{
                width: '130px',
                height: '200px',
                boxShadow: '0 4px 10px grey',
                // objectFit: 'contain',
            }} src={image} />
            <div style={{
                marginLeft: '30px',
            }}>
                <h2 style={{
                    margin: '5px',
                }}>{novel}</h2>
                <h4 style={{
                    margin: '5px',
                }}>{author}</h4>
                <div style={{
                    display: 'flex',
                    gap: '4px',
                }}>
                    <FaStar style={{ color: 'orange', fontSize: '20px' }} />
                    <span>{rating}</span>
                </div>
                <div style={{
                    margin: '15px 0',
                    width: '220px',
                    height: '80px',
                    // border: '0.5px dashed grey',
                    boxSizing: 'border-box',
                    fontSize: '13px',
                    whiteSpace: 'pre-line',
                }}>
                    <BiSolidQuoteAltLeft /> {excerpt} <BiSolidQuoteAltRight />
                </div>
            </div>
        </div >
    )
}