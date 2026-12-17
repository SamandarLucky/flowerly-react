import React, { useEffect } from "react";
import PopularDishes from "./PopularDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import {setNewDishes, setPopularDishes, setTopUsers} from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum"; //@ts-ignore
import "../../../css/home.css";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";


/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data))
});

export default function HomePage() {
  const {setPopularDishes, setTopUsers} = actionDispatch(useDispatch());
  // Selector: Redux Store => Data
  
  console.log(process.env.REACT_APP_API_URL);
  useEffect(() => {
    // Backend server data fetch => Data
    const product = new ProductService();
    product.getPorducts({
      page: 1,
      limit: 4,
      order: "productViews",
      productCollection: ProductCollection.BUQET,
    }).then(data => {
      setPopularDishes(data);
    }).catch((err) => console.log(err));
    
    product.getPorducts({
      page: 1,
      limit: 4,
      order: "createdAt",
      productCollection: ProductCollection.BUQET,
    }).then(data => {
      setNewDishes(data);
    }).catch((err) => console.log(err));

    const member = new MemberService();
    member.getTopUsers()
    .then(data => {
      setTopUsers(data);
    })
    .catch(err => console.log(err) )
  }, []);

  
  return (
    <div className={"homepage"}>

      <PopularDishes />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  );
}
