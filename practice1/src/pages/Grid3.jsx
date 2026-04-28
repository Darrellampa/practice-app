import React from 'react'

const Grid3 = () => {
  return (
      <div className="gap-2 grid sm:grid-cols-12 items-start h-screen">
  <div className="sm:col-span-2 bg-red-400 h-full sm:block hidden ">

    
  </div>



  <div className="sm:col-span-10 min-h-[100px] grid items-start sm:grid-cols-12 gap-2">
    <div className=" bg-amber-950 min-h-[70px] col-span-12 ">

    </div>
     <div className=" bg-blue-700 min-h-[40vh] col-span-3 ">

        
     </div>
     <div className=" min-h-[70px] col-span-9 grid sm:grid-cols-9 gap-2 ">



      <div className=' bg-amber-200 col-span-3 min-h-[100px]'></div>
            <div className=' bg-amber-800 col-span-3 min-h-[70px] '></div>
                  <div className=' bg-black col-span-3 min-h-[70px]'></div>
                  <div className=' bg-black col-span-12 min-h-[368px]'></div>

        
     </div>
      <div className=" bg-amber-950 min-h-[70px] col-span-12 grid sm:grid-cols-10  ">

        <div className=' bg-black col-span-2 min-h-[150px]'></div>
        <div className=' bg-amber-800 col-span-2 min-h-[70px] '></div>
         <div className=' bg-black col-span-2 min-h-[70px]'></div>
          <div className=' bg-amber-800 col-span-2 min-h-[70px] '></div>
          <div className=' bg-black col-span-2 min-h-[70px]'></div>
    </div>
       <div className=" bg-amber-950 min-h-[70px] col-span-12 grid sm:grid-cols-12  ">
               <div className=' bg-amber-800 col-span-8 min-h-[40vh] '></div>
          <div className=' bg-black col-span-4 min-h-[70px]'></div>
       </div>
     


  </div>
  
 
</div>


  )
}

export default Grid3