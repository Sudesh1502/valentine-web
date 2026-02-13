import "./Gallery.css";
import photo1 from "../assets/photo1.jpeg";
import photo2 from "../assets/photo2.jpeg";
import photo3 from "../assets/photo3.jpeg";
import photo4 from "../assets/photo4.jpeg";
import photo5 from "../assets/photo5.jpeg";
import photo6 from "../assets/photo6.jpeg";
import photo7 from "../assets/photo7.jpeg";
import photo8 from "../assets/photo8.jpeg";
import Gifts from "./Gifts";
import { useState } from "react";


function Gallery({ onBack }) {
  const photos = [
  { image: photo1, caption: "Always with you" },
  { image: photo2, caption: "You & Me forever 💕" },
  { image: photo8, caption: "hehehehe 😁" },
  { image: photo3, caption: "My favorite memory 🥹" },
  { image: photo7, caption: "Mai nahi sudhurunga 💫" },
  { image: photo4, caption: "Always together 💫" },
  { image: photo5, caption: "Funny as always 😂" },
  { image: photo6, caption: "lets see 💪" },
];



  return (
    <div className="galleryContainer">
        <button className="backBtn" onClick={onBack}>
  ← Back
</button>

      <h1 className="galleryTitle">Our Memories 📸</h1>

      <div className="galleryGrid">
        {photos.map((photo, index) => (
          <div className={`polaroid polaroid-${index}`} key={index}>
            <img src={photo.image} alt="memory" />
            <p className="caption">{photo.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
