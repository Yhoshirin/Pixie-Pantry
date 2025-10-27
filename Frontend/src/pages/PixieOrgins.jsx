import React from "react";
import "../styles/pixieOrigins.css";

export default function PixieOrgins() {
  return (
    <>
      <div className="sparkle-container">
        {[...Array(15)].map((_, i) => (
          <div key={i} className={`burbujita burbujita${i + 1}`} />
        ))}
      </div>
      <div className="pixie-origins-container">

        <img src="/marco_top.png" alt="Top Frame" className="frame-top" />

        <div className="origin-box">
          <h2>🌿 How Pixie Pantry was born</h2>
          <p>
            Once upon a time, this little pantry of mine began with the magical hands of my mother. She has always had the gift of turning even the humblest ingredients into something warm, comforting and delicious — like tiny miracles in the kitchen.</p>

          <p> I've often seen lonely ingredients scattered in a pantry, forgotten, waiting. And when they go to waste, it's like throwing away little pieces of possibility… and money too. But my mother? She would gather them — no matter how simple or few — and create something extraordinary, like casting a loving spell.</p>

          <p> Pixie Pantry was born from the wish to bring that kind of everyday magic into the digital world. A way to help others find treasures in what they already have, just like she always did.</p>

          <p> And the pixel art… the tiny sparkly fairies? That part is me. Ever since I was little, video games have been my safe place. A soft, cozy corner of my world — just like my mother's food. No matter where I am, her meals always take me home.</p>

          <p> Pixie Pantry is where all those pieces come together: memory, warmth, magic and home — pixel by pixel, plate by plate. 💖✨
          </p>
        </div>

        <img src="/pixie-happy.png" alt="Happy Pixie" className="pixie-outside" />

        <img src="/marco_left.png" alt="LeftFrame" className="frame-corner" />
      </div>
    </>
  );
}
