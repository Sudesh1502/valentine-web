import { useState } from 'react'
import './App.css'
import Nopage from './component/Nopage'
import Yes from './component/Yes'   // 👈 import Yes page

function App() {
  const mainGIF = "https://media.tenor.com/6eYpxA4he1IAAAAi/happy.gif";

  const [no, setNo] = useState(false);
  const [yes, setYes] = useState(false);   // 👈 new state

  // 👉 If yes clicked, show Yes page
  if (yes) {
    return <Yes />;
  }

  return (
    <>
      {no ? (
        <Nopage />
      ) : (
        <div className="app">
          <div className="container">
            <h1>Will you be my valentine 🥹❤️?</h1>

            <div className="imag">
              <img src={mainGIF} alt="Happy GIF" />
            </div>

            <div className="buttons">
              <button
                className="yes"
                onClick={() => {
                  setYes(true);   
                }}
              >
                Yes
              </button>

              <button
                className="no"
                onClick={() => {
                  setNo(true);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
