import { Link } from "react-router-dom"
const Cart = ({ cart, totalPrice, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="cart-section">

      <h2>🛒 Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty. <Link to="/menu">Go to Menu</Link></p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{item.price.toLocaleString()} Riel</p>
              </div>

              <div className="quantity">
                <button onClick={() => onDecrease(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => onIncrease(item)}>
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>

            </div>
          ))}

          <div className="cart-total">
            <h3>Total: {totalPrice.toLocaleString()} Riel</h3>
            <button className="checkout-btn">
              Checkout
            </button>
          </div>
        </>
      )}

    </div>
  )
}

export default Cart
