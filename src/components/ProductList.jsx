import "./cart.css";

function ProductList({products, handleCart}) {

  return (
    <div className="product-list">
      <h2 className="section-title">Popular Items</h2>

      <ul>
        {products.map(product => (
          <li key={product} className="product-item">
            <span style={{color: 'grey'}}>{product}</span>
            <button
              className="add-btn"
              onClick={handleCart}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;