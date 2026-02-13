import { useState } from 'react'
import NoNopage from './NoNoPage';
import Yes from './Yes';

// import './App.css'

function Nopage() {
  const noGIF = "https://media.tenor.com/ZJ0t7DP3FjMAAAAi/milk-and-mocha-gif-mocha-makeing-love.gif";
  const [noo, setNoo] = useState(false);
  const [yes, setYes] = useState(false);

  if (yes) {
    return <Yes/>;
  }

  return (
    <>
    {noo ? <NoNopage /> : <div className="app">
        <div className="container">
          <h1>Why did you said no, think twice 🥹❤️?</h1>
          <div className="imag">
            <img src={noGIF} alt="Happy GIF" />
          </div>

            <div className="buttons">
              <button className="yes" onClick={()=>{
                setYes(true);
              }}>Yes</button>
              <button className="no" onClick={()=>{
                setNoo(true);
              }}>No</button>
            </div>
        </div>
        </div>}
      
    </>
  )
}

export default Nopage
