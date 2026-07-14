import React from 'react'
import Heading from './components/Heading'

import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Login from './pages/Login'


const App = () => {
  return (
    <div>
      <Heading />
      
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product" element={<Product />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </div>
  )
}

export default App
