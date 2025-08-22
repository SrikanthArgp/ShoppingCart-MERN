import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";
import axios from "axios";

export const Product = (props) => {
  const { title, price, image } = props.item;
  //console.log("In Product", props.item.title);
  const { state, dispatch } = useContext(ShopContext);

  return (
    <div className=" flex-col justify-center items-center p-2 m-10 shadow-lg rounded-md hover:scale-105 duration-200">
      <img className=" w-auto h-40 mx-auto" src={image} alt="no product" />
      <div className="text-center">
        <p>
          <b>{title}</b>
        </p>
        <p> ${price}</p>
      </div>
      <button
        className="flex justify-center mx-auto bg-slate-800 p-2 text-white rounded-md"
        onClick={async () => {
         // props.item.quantity = 1
          const cartItem = {
              title : title,
              price : price,
              quantity : 1,
              image : image

          }
          try {
            const tempstate = state.filter((item) => cartItem.title === item.title)
           
            if(tempstate.length == 0) {
               const resCartItem = await axios.post("http://localhost:5000/cart", cartItem)
               console.log(resCartItem.data)
              dispatch({ type: "ADD", payload: resCartItem.data});
            }
              
            
          }
          catch(err){
            console.log(err)
          }
          
        }}
      >
        Add To Cart
      </button>
    </div>
  );
};
