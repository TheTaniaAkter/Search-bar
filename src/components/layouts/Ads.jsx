import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import pic1 from '/src/assets/Ad_1.png'
import pic2 from '/src/assets/Ad_2.png'
import pic3 from '/src/assets/Ad_3.png'
const Ads = () => {
  return (
   <>
   <div className="py-[100px]">
    <Container>
<Flex className={'justify-between gap-x-4'}>
<div className="flex">
    <Image imgSrc={pic1}/>
</div>
<div className="">
      <Image imgSrc={pic2}/>
        <Image imgSrc={pic3} className={'mt-4'}/>
</div>
</Flex>

    </Container>
   </div>
   
   </>
  )
}

export default Ads