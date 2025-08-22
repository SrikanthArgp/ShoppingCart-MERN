import React, { useState, useEffect,useContext } from "react";
import { ShopContext } from "../../context/shop-context";
import { Product } from "./product";

import axios from "axios";

export const Shop = () => {
  const [data, setdata] = useState([]);
  const {dispatch} = useContext(ShopContext);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");
      setdata(response.data);
      console.log(response);
    } catch (err) {
      console.log("Error : ", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:5000/cart");
      dispatch({ type: "ADDALL", payload: response.data });
      console.log(response);
    } catch (err) {
      console.log("Error : ", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div>
      <div className="sm:grid  md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 justify-center items-center">
        {data.map((prod) => {
          // prod.quantity=1;
          return <Product key={prod._id} item={prod} />;
        })}
      </div>
    </div>
  );
};
