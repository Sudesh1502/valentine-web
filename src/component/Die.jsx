import { useState } from 'react'
import Diee from './Diee';
import Yes from './Yes';

// import './App.css'
// import Nopage from './component/Nopage';

function Die() {
  const dieGIF = "https://media.tenor.com/qqRoBpnjOrIAAAAi/tkthao219-bubududu.gif";
  const [diee, setDiee] = useState(false);
  const [yes, setYes] = useState(false);

  if (yes) {
    return <Yes/>;
  }

  return (
    <>
    {diee ? <Diee/>: <div className="app">
        <div className="container">
          <h1>If said no i will die 😭😭❤️?</h1>
          <div className="imag">
            <img src={dieGIF} alt="Happy GIF" />
          </div>

            <div className="buttons">
              <button className="yes" onClick={()=>{
                setYes(true);
              }}>Yes</button>
              <button className="no" onClick={()=>{
                setDiee(true);
              }}>No</button>
            </div>
        </div>
        </div>}
      
    </>
  )
}

export default Die
