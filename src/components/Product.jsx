import React from 'react'
import Image from './Image'
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { addtocart } from '../slices/addtocartslice';

const Product = ({productimg}) => {
    let dispatch = useDispatch()
    let handleaddtocart=()=>{
      dispatch(addtocart("tania love"))
        
    }
  return (
  <div className="mt-4 px-3 relative ">
    <Image imgSrc={productimg} className={'w-full'}/>
    <div className="bg-gray-300 p-3 absolute bottom-6 left-3  opacity-0 hover:opacity-100 hover:duration-100 w-full">
        <div className="flex justify-end items-center gap-x-3">
            <h3>Add To Wish List</h3>
            <FaHeart />
        </div>
        <div className="flex items-center gap-x-3 justify-end" onClick={handleaddtocart}>
            <h3>Add To Cart</h3>
<FaShoppingCart />
        </div>
    </div>
  </div>
  )
}

export default Product