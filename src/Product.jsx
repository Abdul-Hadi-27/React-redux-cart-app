import { useDispatch, useSelector } from "react-redux";
import { addItem, clearAllItems, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  const productSelector = useSelector((state) => state.products.items);
  console.log(productSelector);
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);

  return (
    <div className="grid">
      {productSelector.length > 0 &&
        productSelector.map((item) => (
          <div key={item.id} className="card">
            <img className="h-50" src={item.thumbnail} />
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">$ {item.price}</div>
              <div className="rating">{item.rating}</div>
              {cartSelector.find((cartItem) => cartItem.id == item.id) ? (
                <button  onClick={() => {
                    dispatch(removeItem(item));
                  }}
                 className="btn btn-disable">Remove from Cart</button>
              ) : (
                <button
                  onClick={() => {
                    dispatch(addItem(item));
                  }}
                  className="btn"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default Product;
