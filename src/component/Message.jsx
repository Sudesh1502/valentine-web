import { useState } from "react";
import "./Message.css";
import messageImg from "../assets/messageImg.jpeg";
import { ReactTyped } from "react-typed";

function Message({ onBack }) {
  const [no, setNo] = useState(false);
  const [yes, setYes] = useState(false);

  return (
    <>
    <button className="backBtn" onClick={onBack}>
  ← Back
</button>
      <div className="messageContainer">
        <h1 className="messageHead">Thank you for being my valentine 🥹❤️</h1>
        <div className="messageImg">
          <div className="polaroid">
            <img className="messagephoto" src={messageImg} alt="us" />
            <div className="caption">
                Be my forever♥️
            </div>
          </div>
        </div>
        <p className="messagePara">
          <ReactTyped
            strings={[
              `Happy Valentine’s Day my love 🥹♥️🧿 Even though I’m not with you at
      this moment, evertime all I want is only youuu 🥹♥️ Without you, I
      feel completely incomplete… <br/>
      I know things are a little tough right now, but we’ll get through this together.
      You are the reason I started believing in love 🧿♥️ <br/>
      The one thing I’ll always be grateful for is having you in my life.
      Seeing you happy makes me the happiest 🥹✨
      Thank you for staying with me when no one else was there… even to notice me.
      This foolish, dumb boy is always by side...no matter what happens ♥️🧿💯✨ <br/>
      I loooooove youuuuu sooooo much dumbooo 🥹♥️🧿🫴🫳✨
      Thank you for choosing me again and again 💞
      Once again, Happy Valentine’s Day... my shona ♥️🍫🧿✨`,
            ]}
            typeSpeed={30}
            showCursor={true}
            html={true} // ⭐ important
          />
        </p>
      </div>
    </>
  );
}

export default Message;
