import { useState } from "react";
import Message from "./Message";
import FloatingHearts from "./FloatingHearts";
import Gallery from "./Gallery";
import "./Gifts.css";

function Gifts() {
  const [selectedGift, setSelectedGift] = useState(null);

  const gifts = [
    {
      name: "Something Special",
      image: "https://media.tenor.com/iS4-T1xc_fAAAAAj/milk-and-mocha.gif",
    },
    {
      name: "May Ur Fav",
      image: "https://media.tenor.com/Fbn5TaLW_x8AAAAi/wwww.gif",
    },
  ];

  if (selectedGift) {
    return (
      <div className="heartsbg">
        <FloatingHearts />

        {selectedGift.name === "Something Special" && (
          <Message onBack={() => setSelectedGift(null)} />
        )}

        {selectedGift.name === "May Ur Fav" && (
          <Gallery onBack={() => setSelectedGift(null)} />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <h1>These all for you 😘😘...</h1>

        <div className="gifts">
          {gifts.map((gift, index) => (
            <div
              className="box"
              key={index}
              onClick={() => setSelectedGift(gift)}
            >
              <img className="giftImg" src={gift.image} alt={gift.name} />
              <h4>{gift.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gifts;
