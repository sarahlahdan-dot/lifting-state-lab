import "./App.css";

import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControls";

import CartSummary from "./components/CartSummary";
import ProductList from "./components/ProductList";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

   function handleIncrease(){
    setCount(count + 1)
  }

  function handleDecrease(){
    
    setCount(count - 1)
  }

  return (
    <div className="app">
      <h1>Latabat</h1>
      {/* Exercise 1 */}
      <section className="section">
        <h1 className="title">Exercise 1: Lifted Counter State</h1>
        <CounterDisplay count={count}/>
        <CounterControls count={count} handleIncrease={handleIncrease} handleDecrease={handleDecrease}/>
      </section>

      {/* BONUS: Exercise 2 */}
      <section className="section">
        <h1 className="title">Exercise 2: Shopping Cart</h1>
        <CartSummary />
        <ProductList />
      </section>
    </div>
  );
}

export default App;
