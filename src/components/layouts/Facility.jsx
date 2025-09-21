import React from 'react'
import { PiNumberTwoBold } from "react-icons/pi";
import Container from '../Container';
import Flex from '../Flex';
import { FaTruck } from "react-icons/fa";
import { FaUndoAlt } from "react-icons/fa";
const Facility = () => {
  return (
   <>
   <div className="py-3 bg-amber-100">
 <Container>
<Flex className={'justify-between '}>
   <div className="flex items-center gap-x-2">
<PiNumberTwoBold />
<h3>Two years warranty</h3>
    </div>
    <div className="flex items-center gap-x-2">
        <FaTruck />
        <h3>Free shipping</h3>
    </div>
    <div className="flex items-center gap-x-2">
<FaUndoAlt />
<h3>Return policy in 30 days</h3>
    </div>

</Flex>

 </Container>
   </div>
   
   </>
  )
}

export default Facility