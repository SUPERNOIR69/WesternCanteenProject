import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './component/Navbar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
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

const AppContent = () => {

  const [cart, setCart] = useState([])

  const location = useLocation()

  const page = location.pathname === '/menu'
    ? 'menu'
    : location.pathname === '/cart'
    ? 'cart'
    : 'home'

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
    <>
      <Navbar page={page} totalItems={totalItems} />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home dishes={dishes} onAddToCart={addToCart} />}
          />

          <Route
            path="/menu"
            element={<Menu dishes={dishes} onAddToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                totalPrice={totalPrice}
                onIncrease={addToCart}
                onDecrease={decreaseQuantity}
                onRemove={removeFromCart}
              />
            }
          />
        </Routes>
      </main>
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App