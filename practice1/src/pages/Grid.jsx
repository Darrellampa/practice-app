import React from 'react'
import About1 from '../routes/About1'
import Home from '../routes/Home'

const Grid = () => {
  return (
      <div className="gap-2 grid sm:grid-cols-12 items-start h-screen">
  <div className="sm:col-span-2 bg-red-400 h-full sm:block hidden shrink-0 w-[300px]  ">

    
  </div>

  <div className="sm:col-span-10 min-h-[100px] grid items-start  gap-1">
    <div className=" bg-amber-950 min-h-[70px] ">
      

        
    </div>
     <div className=" bg-blue-700 min-h-[70px] ">

        
     </div>
<div className='h-[87vh] overflow-y-scroll'>
   <About1 />
   <Home />
</div>

  </div>
  
 
</div>







  )
}

export default Grid