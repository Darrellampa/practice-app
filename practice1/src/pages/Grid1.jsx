import React from 'react'

const Grid1 = () => {
  return (
    <div className='h-screen  gap-2'>
    <div className='sm:grid-col-12 bg-amber-500 h-[10vh] '></div>
    <div className='sm:grid-col-12 bg-amber-950 h-[20vh]'></div>


    <div className=' grid sm:grid-cols-12 h-full items-start gap-1' >
   
<div className=' sm:col-span-2 bg-blue-800 h-full'></div>


<div className=' sm:col-span-10 h-screen grid grid-cols-12  grid-rows-[50vh] gap-1 '>

  <div className='sm:col-span-4 bg-amber-500 h-[50vh]'></div>
  <div className='sm:col-span-8 bg-fuchsia-600 h-[50vh]'></div>

  <div className='col-span-12 bg-cyan-100 h-[50vh]'></div>


</div>



    </div>







    
    </div>
  )
}

export default Grid1