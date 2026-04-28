import React from 'react'

const Grid4 = () => {
  return (
    <div className=' grid sm:grid-cols-11 h-screen items-start gap-2 '> 
      <div className=' col-span-1 bg-amber-400 h-full  '></div>
      <div className=' col-span-5 grid sm:grid-cols-1 gap-2'>
        <div className=' col-span-1 bg-amber-900 min-h-[40vh]'></div>
         <div className=' col-span-1 bg-blue-900 min-h-[60vh]'></div>

      </div>


      <div className=' col-span-5 h-full bg-fuchsia-600'></div>





    </div>
  )
}

export default Grid4