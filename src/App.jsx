
import React, { useState } from 'react'
import DishCard from './component/DishCard'
import './App.css'

import friedRice from './assets/friedrice.png'
import kuyTeav from './assets/kuyteav.png'
import lokLak from './assets/loklak.png'
import fishAmok from './assets/fishamok.png'
import numBanhChok from './assets/numbanhchok.png'
import icedCoffee from './assets/icedcoffee.png'

const dishes = [
  { id: 1, name: "Fried Rice", price: 6000, soldOut: false, popular: false, image: friedRice },
  { id: 2, name: "Kuy Teav", price: 7000, soldOut: false, popular: true, image: kuyTeav },
  { id: 3, name: "Lok Lak", price: 9000, soldOut: false, popular: true, image: lokLak },
  { id: 4, name: "Fish Amok", price: 10000, soldOut: true, popular: false, image: fishAmok },
  { id: 5, name: "Num Banh Chok", price: 5000, soldOut: false, popular: false, image: numBanhChok },
  { id: 6, name: "Iced Coffee", price: 4000, soldOut: false, popular: false, image: icedCoffee },
]

const App = () => {

  const [cart, setCart] = useState([])

  // Add dish to cart
  const addToCart = (dish) => {
    const existingDish = cart.find(item => item.id === dish.id)

    if (existingDish) {
      setCart(cart.map(item =>
        item.id === dish.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...dish, quantity: 1 }])
    }
  }

  // Remove one quantity
  const decreaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0))
  }

  // Remove entire dish
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  // Calculate total items
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  return (
    <div className="container">

      <header className="header">
        <h1>🍜 Western Canteen</h1>
        <p>Best Food With Affordable Price For Students!!</p>

        <div className="cart-count">
          🛒 My Cart ({totalItems})
        </div>
      </header>

      <h2 className="section-title">Our Menu</h2>

      <div className="menu">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            name={dish.name}
            price={dish.price}
            soldOut={dish.soldOut}
            popular={dish.popular}
            image={dish.image}
            onAddToCart={() => addToCart(dish)}
          />
        ))}
      </div>

      {/* Shopping Cart */}
      <div className="cart-section">

        <h2>🛒 Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty. Add some delicious food!</p>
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
                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => addToCart(item)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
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

    </div>
  )
}

export default App
