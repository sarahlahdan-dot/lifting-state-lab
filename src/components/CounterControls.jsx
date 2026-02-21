import "./counter.css";


function CounterControls({count,handleDecrease,handleIncrease}) {
    
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={handleDecrease}
        
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={handleIncrease}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
