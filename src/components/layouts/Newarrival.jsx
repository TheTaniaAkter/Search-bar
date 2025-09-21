import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Product from '../Product'
import cat from '/src/assets/31_grande 1.png'
import busket from '/src/assets/16_af000deb-7f2c-40c0-af34-6225fb7af5cd_grande 1.png'
// =====================
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slider from "react-slick";
import { GoDotFill } from "react-icons/go";
// ======================
import { useState,useEffect } from 'react'
import axios from 'axios'
const Newarrival = () => {
    let [allData,setAllData] =useState([])
    useEffect (()=>{
        async function allDatas () {
let data= await axios.get("https://dummyjson.com/products")
setAllData(data.data.products)

        }
        allDatas()
    },[])
    // ==========================
     var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
     appendDots: dots => (
      <div >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div  className='absolute bottom-10'>
      <GoDotFill />
      </div>
    )
  
  };
  return (
 <>
 <Container>
    <h2>New Arrival</h2>
     <Slider {...settings}>
        {allData.map((item)=>
      <div>
      <Product productimg={item.thumbnail}/>
      </div>
)}
      {/* <div>
      <Product productimg={busket}/>
      </div>
      <div>
       <Product productimg={cat}/>
      </div>
      <div>
       <Product productimg={busket}/>
      </div>
      <div>
        <Product productimg={cat}/>
      </div>
      <div>
        <Product productimg={busket}/>
      </div> */}
    </Slider>
 </Container>


{/* ===================== */}
  {/* <div className="py-6">
    <Container>
<h2>New Arrival</h2>
<Flex className={' mt-4 gap-x-3'}>
<Product productimg={cat}/>
<Product productimg={busket}/>
<Product productimg={cat}/>
<Product productimg={busket}/>
<Product productimg={cat}/>
<Product productimg={busket}/>
</Flex>
    </Container>
  </div> */}
 </>
 
  )
}

export default Newarrival
