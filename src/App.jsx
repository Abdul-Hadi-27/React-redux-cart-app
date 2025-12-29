import React from 'react'
import Header from './Header'
import Product from './Product'
import { useDispatch } from 'react-redux'
import { Route, Routes } from 'react-router-dom'
import CartList from './redux/CartList'

const App = () => {
   const dispatch=useDispatch()
  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/'  element={<Product/>}/>
        <Route path='/cart'  element={<CartList/>}/>
      </Routes>
    
    </div>
  )
}

export default App