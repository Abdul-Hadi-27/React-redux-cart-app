import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItems, removeItem } from "./slice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const CartList = () => {
  const cartSelector = useSelector((state) => state.cart.items);
   const navigate=useNavigate();
  console.log(cartSelector);
  const [cartItems, setCartItems] = useState(cartSelector);
   const dispatch=useDispatch();
   useEffect(() => {
   setCartItems(cartSelector)

   }, [cartSelector])
   
  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTempItems = cartSelector.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });

    setCartItems(cartTempItems);
  };
   const handlePlaceOrder=()=>{
    localStorage.clear();
    dispatch(clearAllItems())
    toast('Order Placed')
    navigate('/')
   }
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart Items</h2>
        <span>{cartSelector.length} items</span>
      </div>
      {cartItems.length > 0
        ? cartItems.map((item, id) => (
            <div className="cart-item" key={id}>
              <div className="item-info">
                <img src={item.thumbnail} />
              </div>
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>{item?.brand}</p>
              </div>
              <div className="item-actions">
                <div className="flex">
                  <input
                    onChange={(e) => {
                      manageQuantity(item.id, e.target.value);
                    }}
                    value={item.quantity ? item.quantity : 1}
                    className="m-10 outline-3"
                    type="number"
                    placeholder="enter quantity"
                  />
                  <div>
                    <span className="price">
                      $
                      {(item.quantity
                        ? item.price * item.quantity
                        : item.price
                      ).toFixed(2)}
                    </span>
                    <button onClick={()=>{
                        dispatch(removeItem(item))
                    }} className="btn">Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        : null}
      <div className="cart-footer">
        Total:$
        {cartItems.reduce(
          (sum, item) =>
            item.quantity ? sum + item.price * item.quantity : sum + item.price,
          0
        )}
      </div>
      <button  onClick={
        handlePlaceOrder
      } className="btn">Place Order</button>
    </div>
  );
};

export default CartList;
