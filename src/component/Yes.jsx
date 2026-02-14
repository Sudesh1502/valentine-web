import { useState } from 'react'
import Gifts from './Gifts';


function Yes() {
  const yesgif = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";
     const [gifts, setGifts] = useState(false); 

  return (
    <>
    {gifts ? <Gifts/> :  <div className="app">
        <div className="container">
          <h1>Yeaaa.. I Knew it...😘❤️</h1>
          <h1>Happy Valentine's Day My Cutie😘😘❤️🎊🍫</h1>
          <div className="imag">
            <img src={yesgif} alt="Happy GIF" />
          </div>

            <div className="buttons">
              <button className="yes" onClick={()=>{
                setGifts(true);
              }}>See Gifts For You</button>
              
            </div>
        </div>
        </div>
        }
      
    </>
  )
}

export default Yes
