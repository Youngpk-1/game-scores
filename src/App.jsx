import { useState } from "react";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);

  // 3 point score
  function threePointer() {
    setScore(score + 3);
  }
  // 2 point score
  function twoPointer() {
    setScore(score + 2);
  }
  // free throw score
  function freeThrow() {
    setScore(score + 1);
  }
  //reset score
  function resetScore() {
    setScore(0);
  }

  let winner;
  if (score > 100) {
    winner = <h1> You Win!</h1>;
  } else {
    winner = <h1> Keep Going! </h1>;
  }

  return (
    <>
      <h1 className="score-board" style={headerStyle}>
        Miami Heat Score: {score}
        <br></br>{winner}
      </h1>
    
      <div style={{ display: "flex", justifyContent: "space-evenly" }}>
        <button type="button" className="btn btn-danger" onClick={twoPointer}>
          Two Pointer
        </button>
        <button type="button" className="btn btn-dark" onClick={threePointer}>
          Three Pointer
        </button>
        <button type="button" className="btn btn-danger" onClick={freeThrow}>
          Free Throw
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={resetScore}
        >
          Start Over
        </button>
      </div>
      <div style={footerStyle}>Total Score: {score}</div>
    </>
  );
}

const headerStyle = {
  backgroundColor: "black",
  color: "red",
  padding: "1em",
  textAlign: "center",
};

const footerStyle = {
  textAlign: "center",
  fontSize: "medium",
  fontWeight:"bold",
  padding: "3em",
  borderStyle: "inset",
  borderColor: "black",
  borderRadius: "250px",
  backgroundColor: "red",
  marginTop: "3%",
};

export default App;
