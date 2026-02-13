import { useState } from "react";
import Die from "./Die";
import Yes from "./Yes";

// import './App.css'

function NoNopage() {
  const nooGIF = "https://media1.tenor.com/m/HyJM0AHnnKUAAAAC/milk-mocha.gif";
  const [die, setDie] = useState(false);
  const [yes, setYes] = useState(false);

  if (yes) {
    return <Yes/>;
  }

  return (
    <>
      {die ? (
        <Die />
      ) : (
        <div className="app">
          <div className="container">
            <h1>Pleaseeeeeeeeeeeeee 😭❤️!</h1>
            <div className="imag">
              <img src={nooGIF} alt="Happy GIF" />
            </div>

            <div className="buttons">
              <button className="yes" onClick={() => {
                setYes(true);
              }}>
                Yes
              </button>
              <button className="no" onClick={() => {
                setDie(true);
              }}>
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default NoNopage;
