import "./FloatingHearts.css";

function FloatingHearts() {
  const hearts = new Array(45).fill(0);

  return (
    <div className="heartsContainer">
      {hearts.map((_, i) => {
        const left = Math.random() * 100;        // random horizontal
        const duration = 5 + Math.random() * 5;  // 5s to 10s
        const size = 15 + Math.random() * 15;    // size variation

        return (
          <span
            key={i}
            className="heart"
            style={{
              left: `${left}%`,
              animationDuration: `${duration}s`,
              fontSize: `${size}px`,
            }}
          ></span>
        );
      })}
    </div>
  );
}

export default FloatingHearts;
