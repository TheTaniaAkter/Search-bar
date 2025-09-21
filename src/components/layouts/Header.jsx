import  { useState } from 'react'
import Container from '../Container'
import Flex from '../Flex'

import logo from '/src/assets/OREBI©.png'
import Image from '../Image'
import { Link } from 'react-router-dom'
import { FaBars } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import SearchResultsList from '../SearchResultsList'
const Header = () => {
  // =================
  const[results,setResults] =useState([])
  // ===================
  // =================================================
  const [input,setInput]=useState("")
const fetchData =(value)=> {
  fetch("https://dummyjson.com/products").then((response)=>response.json()).then(json=>{
   const results = json.filter((user)=>{
    return  value && user && user.name && user.name.toLowerCase().includes(value)
   })
   setResults(results)
    
  })
}
const handleChange =(value)=>{
  setInput(value)
  fetchData(value)
}
  // ================================================
  // ===================
let [show,setshow]=useState(false)
const handlebtn =()=>{
  setshow(!show)
}
  // ===================
  return (
    <>
   <div className="py-4 bg-white">
    <Container>
        <Flex className={'justify-between '}>
<div className="w-[40%]">
<Link to={'/'}>  <Image imgSrc={logo}/></Link>
</div>
<div className="w-[60%]">
    <ul className='flex gap-x-3 text-menuclor text-[14px]'>
      <Link to={'/'}><li className='hover:text-menuhover font-bold duration-500'>Home</li></Link>
       <Link to={'shop'}><li className='hover:text-menuhover font-bold duration-500'>Shop</li></Link>
        <Link to={'about'}><li className='hover:text-menuhover font-bold duration-500'>About</li></Link>
         <Link to={'contacts'}><li className='hover:text-menuhover font-bold duration-500'>Contacts</li></Link>
          <Link to={'journal'}><li className='hover:text-menuhover font-bold duration-500'>Journal</li></Link>
    </ul>
</div>

        </Flex>
    </Container>
   </div>
   

   <div className="py-5 bg-gray-400">
  <Container>
    <Flex className={'justify-between'}>
          <div className="flex gap-x-3 items-center">
<button onClick={handlebtn}><FaBars  className='relative'/>
{show&& (
  <div className="py-[100px] px-[100px] bg-black absolute top-[20%] rounded-2xl ">
<ul>
  <li className='text-amber-50 absolute top-[30px] left-[30px]'>Furniture</li>
    <li className='text-amber-50 absolute top-[60px] left-[30px]'>Cosmetics</li>
    <li className='text-amber-50 absolute top-[90px] left-[30px]'>Grocery</li>
    <li className='text-amber-50 absolute top-[120px] left-[30px]'>Clothes</li>
    <li className='text-amber-50 absolute top-[150px] left-[30px]'>Shoes</li>
</ul>

  </div>
)}


</button>
<h4>Shop by Category</h4>
    </div>
    <div className="relative">
        <input type="text" placeholder='Search Products' className='w-[270px] bg-amber-50 py-3 px-5 text-black outline-0' value={input} onChange={(e)=>handleChange(e.target.value)}/>
<FaSearch  className='absolute top-1/2 right-4 -translate-y-1/2' setResults={setResults}/>
{/* =============== */}
 <div className="absolute top-[100px] bg-amber-200 w-[100%] overflow-scroll max-h-[200px]">
  <SearchResultsList results={results}/>
 </div>
  {/* ==================== */}
    </div>
  
    <div className="flex gap-x-4">
    <div className="flex">
            <FaUserEdit />
        <FaCaretDown />
    </div>
<FaShoppingCart />
    </div>
    </Flex>
  </Container>
   </div>
    </>
  )
}

export default Header