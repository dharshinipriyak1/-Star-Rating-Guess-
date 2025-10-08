import React, { useState } from "react";
import headphone from "./assets/Headphone.jpg"; 

function StarRatingGame() {
  const [secret, setSecret] = useState(Math.floor(Math.random() * 5) + 1);
  const [guess, setGuess] = useState(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);

  const handleGuess = (value) => {
    setGuess(value);
    if (value === secret) {
      setScore(score + 1);
    }
  };

  const nextRound = () => {
    setSecret(Math.floor(Math.random() * 5) + 1);
    setGuess(null);
    setRound(round + 1);
  };

  return (
    <div style={styles.pageBackground}>
      <div style={styles.card}>
        <h2>Star Rating Guess Game</h2>
        <p style={{ fontSize: "1.2rem",marginBottom: "10px"}}>
          Round: {round} | Score: {score}
        </p>

        {/* Product Card */}
        <div style={styles.product}>
          <img
            src={headphone}
            alt="product"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "8px",
            }}
          />
          <div>
            <h2>Wireless Headphone</h2>
            <p style={{fontSize:"1.2rem"}}>$59.99</p>
          </div>
        </div>

        {/* Stars to click */}
        <div style={styles.stars}>
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              style={{
                fontSize: "50px",
                cursor: "pointer",
                color: guess === num ? "gold" : "lightgrey",
                transition: "0.2s",
              }}
              onClick={() => handleGuess(num)}
            >
              ★
            </span>
          ))}
        </div>

        {/* Result */}
        {guess && (
          <div>
            <p>
              You guessed: {guess} ⭐ | Actual: {secret} ⭐
            </p>
            {guess === secret ? (
              <p style={{ color: "lightgreen" }}>✅ Correct! +1 point</p>
            ) : (
              <p style={{ color: "salmon" }}>❌ Wrong! Try again next round</p>
            )}
            <button style={styles.button} onClick={nextRound}>
              Next Round
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  pageBackground: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, rgb(58, 12, 163), rgb(124, 77, 255), rgb(203, 171, 255))",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "320px",
    padding: "20px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "12px",
    textAlign: "center",
    background: "rgba(56, 27, 83, 0.8)", 
    color: "white",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
    backdropFilter: "blur(6px)", 
  },
  product: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "15px",
  },
  stars: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "15px",
  },
  button: {
    background: "rgb(110, 65, 198)",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  },
};

export default StarRatingGame;
