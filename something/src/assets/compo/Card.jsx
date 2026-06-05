import React, { useState } from 'react'

import { RiBookmarkLine } from "react-icons/ri";
import { RiBookmarkFill } from "react-icons/ri";

import { MdOutlineBookmarkBorder } from "react-icons/md";
import { MdOutlineBookmark } from "react-icons/md";


const Card = (prop) => {
    const saved=()=>{
        setfirst(!save)
    }

     const [save, setfirst] = useState(true)
  return (
    
     <>
     <div className='w-50  bg-[hsla(0,1%,83%,1)] flex flex-col gap-[4px] p-[3px] rounded-[12px] ' >
     <div className='w-50 flex justify-between p-[8px] items-end '>
     <div className=' inline rounded-full bg-white '>
        <img className='w-6 rounded-full bg-[#e1e4e7] p-[3px] w-fit m-[2px]     shadow-[1px_1px_1px_#00000073] h-6 '
         src={prop.img} alt="" />
        
         </div>
         <div className={`flex w-[70px]  rounded-[3px]  h-[22px] items-center justify-evenly ${save?"bg-white text-black border-[whitesmoke]  border  ":"bg-[#383535b3] text-white "}`} onClick={saved}>
           <span className='text-[12px]  '>{save?"save":"saved"}</span> 
     {save? <MdOutlineBookmarkBorder/>  : <MdOutlineBookmark/>  }       
         
 
         </div>

        
         </div> 
         <div className='flex  items-end m-[5px]'>
            <h4 className='text-[14px] text-[revert] '>{prop.cname}</h4>
          <h6 className='text-[8px]   '> {prop.days}</h6>
</div>

   <div ><h4 className='text-14px'>{prop.post}</h4></div>
 
 <div className='flex text-[9px]'>
    <div className='  bg-[whitesmoke] p-[2px] rounded-[2px]  font-light font-sans  mr-[2px]'><p>{prop.timeing}</p> </div>
    <div className='bg-[whitesmoke] p-[2px] rounded-[2px] font-light font-sans mr-[2px]'><p>{prop.level}</p></div>
 </div>
   
    <hr className='p-[12px]' />
 
 <div className='flex justify-around'>
    <div><p className='font-sans font-semibold'> {prop.pay}</p>
     <p className='font-thin font-sans text-[11px]'> {prop.location}</p>
    </div>

 
  <div><button className='bg-black text-white w-[103px] rounded-[8px] p-1'>Apply now</button></div>
     </div>
     </div>

     
     </>
  )
}

export default Card
 