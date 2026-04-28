import React from 'react'

const Grid2 = () => {
  return (
       <div className='  bg-amber-200 h-screen'>
       
       
              <div className=' sm:grid-cols-12 bg-black h-[4vh] gap-2'> </div>
                  <div className=' sm:grid-cols-12 bg-amber-900 h-[5vh] gap-2'> </div>

                  <div className=' grid sm:grid-cols-12 bg-amber-400 gap-3 border-2 gap-2 '> 
              <div className=' sm:col-span-2 bg-amber-800 h-[15vh]'></div>
              <div className=' sm:col-span-2 bg-blue-700 min-h-[100px]'></div>
              <div className=' sm:col-span-2 bg-amber-100 min-h-[100px]'></div>
              <div className=' sm:col-span-2 bg-cyan-600 min-h-[100px]'></div>
              <div className=' sm:col-span-2 bg-fuchsia-300 min-h-[100px]'></div>


                  </div>
           <div className="gap-2 grid sm:grid-cols-12 mt-1 gap-2">
          <div className="sm:col-span-8 bg-indigo-400 min-h-[30vh]"></div>
           <div className="sm:col-span-4 bg-lime-500 min-h-[30vh]"></div> 
            </div>



               <div className="gap-2 grid sm:grid-cols-12 mt-1 gap-2">


          <div className="sm:col-span-8 bg-indigo-400 min-h-[50vh] grid sm:grid-cols-6  items-start grid-rows-[30vh] gap-2">

              <div className=' sm:col-span-2 bg-amber-500 h-[30vh]'></div>
              <div className=' sm:col-span-2 bg-amber-100 h-[30vh]'></div>
              <div className=' sm:col-span-2 bg-black h-[30vh]'></div>

              <div className=' sm:col-span-6 bg-blue-400 h-[30vh]'></div>
              






          </div>
           <div className="sm:col-span-4 bg-lime-500 min-h-[40vh] ">


            </div> 
            </div>





       
       
       </div>
       
  )
}

export default Grid2