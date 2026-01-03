import { Route, Routes } from "react-router-dom"
import Navbar from './components/navbar'
import Home from './components/home'
import Cart from './components/cart'
import Signup from "./components/signup"


function App() {

  return (
    <div>
      <div className="bg-slate-900">
        <Navbar />
      </div>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
    </div>
  )
}

export default App
