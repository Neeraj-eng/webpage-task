import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import Cartiteam from './cartitem'

function Cart() {
  const cart = useSelector((state) => state.cart)
  const [total, settotal] = useState(0)

  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price, 0)
    settotal(sum.toFixed(2))
  }, [cart])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {cart.length > 0 ? (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((iteam) => (
              <Cartiteam key={iteam.id} iteam={iteam} />
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 h-fit">
            <h2 className="text-xl font-bold mb-4 uppercase text-green-600">Your Cart</h2>

            <div className="flex justify-between mb-2 text-gray-600">
              <span>Quantity</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between font-semibold text-lg">
              <span>Total Ammount</span>
              <span>${total}</span>
            </div>

            <button className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
              Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[70vh]">
          <h1 className="text-2xl font-semibold mb-4">
            Your Cart is empty!
          </h1>
          <NavLink to="/">
            <button className="bg-green-600 hover:bg-green-800 text-white px-6 py-2 rounded-lg transition">
              Shop Now
            </button>
          </NavLink>
        </div>
      )}
    </div>
  )
}

export default Cart
