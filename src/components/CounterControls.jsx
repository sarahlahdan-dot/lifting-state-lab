import "./counter.css";

function CounterControls({count,increase,decrease}) {
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={decrease}
      >
        -
      </button>

      <button
        className="btn primary"
        onClick={increase}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
