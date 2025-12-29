import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const AddtoCart = () => {
    const cartSelector=useSelector((state)=>state.cart.items)
    console.log(cartSelector.length)
    
  return (
    <div className='flex items-center'>
        <Link to='/cart'><i className="fa-solid fa-cart-shopping text-xl"></i> <sup className='text-white font-bold border rounded-2xl bg-red-500  px-3 py-1 text-lg'>{cartSelector.length?cartSelector.length:0}</sup></Link>
    </div>
  )
}

export default AddtoCart