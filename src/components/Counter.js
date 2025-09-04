import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const pricePerUnit = 1000;
  const totalPrice = count * pricePerUnit;

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card" style={{ width: '300px', textAlign: 'center' }}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEw2ce40BkWdXvgMffW8BefaU8jogoAzSNDA&s"
          alt="Watch"
          className="card-img-top"
        />
        <div className="card-body">
          <h2 className="card-title">Smart Watch</h2>
          <p className="card-text">Price per piece: ₹{pricePerUnit}</p>
          <p className="card-text">Total: ₹{totalPrice}</p>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <button
              style={{ borderRadius: '5px' }}
              onClick={() => {
                if (count > 0) setCount(count - 1);
              }}
            >
              -
            </button>
            <input
              style={{ width: '40px', textAlign: 'center' }}
              type="number"
              value={count}
              readOnly
            />
            <button
              style={{ borderRadius: '5px' }}
              onClick={() => setCount(count + 1)}
            >
              +
            </button>
          </div>

          <h5>SAVE FOR LATER</h5>
          <h5>REMOVE</h5>
          <button type="button" className="btn btn-info mt-2">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
