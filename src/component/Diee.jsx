import { useState } from 'react'
import Yes from './Yes';

// import './App.css'
// import Nopage from './component/Nopage';

function Diee() {
  const diee = "https://media.tenor.com/r18fS3-lbQQAAAAi/tkthao219-bear.gif";
  const [yes, setYes] = useState(false);

  return (
    <>
    {yes ? <Yes/> : <div className="app">
        <div className="container">
          <h1>Died, but you still have a chance 🥹❤️?</h1>
          <div className="imag">
            <img src={diee} alt="Happy GIF" />
          </div>

            <div className="buttons">
              <button className="yes" onClick={()=>{
                setYes(true);
              }}>Yes</button>
            </div>
        </div>
        </div>}
      
    </>
  )
}

export default Diee
