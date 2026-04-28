import React from 'react'

const Row = () => {
  return (
    <div className='grid grid-cols-8 grid-rows-6 gap-3 h-screen p-3 bg-[#2b0000]'>

      
      <div className='bg-white rounded-xl shadow flex items-center justify-center'>
        <div className="text-[10vh] text-gray-700">✦</div>
      </div>

      <div className='bg-white rounded-xl shadow row-start-2 row-span-2 flex flex-col items-center justify-center'>
        <div className="w-1 h-24 bg-gray-200 rounded-full relative ">
          <div className="w-4 h-4 bg-cyan-400 rounded-full absolute bottom-6 -left-1.5 shadow"></div>
        </div>
      </div>

  
      <div className='bg-white rounded-xl shadow row-start-4 col-span-3 row-span-2 p-5'>
        <h3 className="font-semibold text-lg mb-3">App Finance Tools</h3>
        <div className="space-y-2 mb-4">
          <div className="h-1.5 bg-gray-200 rounded"></div>
          <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
        </div>
        <div className="flex gap-3 ">
          {[1,2,3,4].map(i=>(
            <div key={i} className="w-8 h-8 bg-cyan-400 rounded-full shadow"></div>
          ))}
        </div>
      </div>

     
      <div className='bg-white rounded-xl shadow row-start-6 flex items-center justify-center'>
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-gray-200 shadow-inner"></div>
      </div>

 
      <div className='bg-white rounded-xl shadow row-start-6 col-span-2 p-3'>
        <p className="text-[2vh] text-gray-500 mb-2 text-5xl">85% Documents Automated</p>
        <div className="flex items-end gap-1 h-20">
          <div className="w-2 bg-gray-200 h-6 rounded"></div>
          <div className="w-2 bg-cyan-400 h-12 rounded"></div>
          <div className="w-2 bg-gray-200 h-10 rounded"></div>
          <div className="w-2 bg-cyan-400 h-16 rounded"></div>
        </div>
      </div>

     
      <div className='bg-cyan-400 rounded-xl shadow col-span-2 row-start-1 row-end-4 p-6 flex flex-col justify-center'>
        <h3 className="text-2xl font-bold text-black mb-5">Profile</h3>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gray-900 rounded-full shadow"></div>
          <div className="space-y-2">
            <div className="h-2.5 w-24 bg-black rounded"></div>
            <div className="h-2.5 w-16 bg-black rounded"></div>
          </div>
        </div>
      </div>

   
      <div className='bg-white rounded-xl shadow col-span-3 row-start-1 flex items-center px-6'>
        <div className="w-full h-1.5 bg-gray-200 rounded-full relative">
          <div className="w-4 h-4 bg-cyan-400 rounded-full absolute left-10 -top-1.5 shadow"></div>
        </div>
      </div>

      
      <div className='bg-gray-900 rounded-xl shadow row-start-2 row-end-4 flex items-center justify-center'>
        <span className="text-2xl font-bold text-cyan-400">9m</span>
      </div>

    
      <div className='bg-white rounded-xl shadow row-start-4 flex items-center justify-center'>
        <div className="w-10 h-10 bg-black text-cyan-400 flex items-center justify-center rounded-full shadow">
          ~
        </div>
      </div>

      
      <div className='bg-white rounded-xl shadow row-start-2 row-end-5 col-span-2 p-5 flex flex-col justify-between'>
        <h4 className="text-[3vh] text-gray-500">Revenue Growth</h4>
        <div className="flex items-end gap-2 h-24">
          <div className="w-3 bg-gray-200 h-12 rounded"></div>
          <div className="w-3 bg-gray-200 h-16 rounded"></div>
          <div className="w-3 bg-gray-200 h-24 rounded"></div>
          <div className="w-3 bg-cyan-400 h-14 rounded"></div>
        </div>
        <p className="font-bold text-xl">1.8B, 9M</p>
      </div>

   
      <div className='bg-white rounded-xl shadow row-start-5 row-end-8 col-span-5 p-6 flex flex-col justify-center '>
        <p className="font-semibold text-lg mb-4">Installation 1/6</p>
        <div className="h-3 bg-gray-200 rounded-full mb-4">
          <div className="w-1/3 h-3 bg-cyan-400 rounded-full"></div>
        </div>
        <div className="h-1 bg-gray-200 rounded"></div>
      </div>

    
      <div className='bg-white rounded-xl shadow row-start-1 row-end-3 col-span-2 flex flex-col items-center justify-center'>
        <div className="w-20 h-20 rounded-full border-[6px] border-cyan-400 flex items-center justify-center shadow-inner">
          <span className="text-xl font-bold">90%</span>
        </div>
      </div>

  
      <div className='bg-white rounded-xl shadow row-start-3 row-end-5 col-span-2 p-5 flex flex-col justify-between '>
        <div>
          <p className=" text-gray-500 text-4xl">Integration</p>
          <p className="text-2xl font-bold">80%</p>
        </div>
        <div className="h-2 bg-gray-200 rounded-full">
          <div className="w-4/5 h-2 bg-black rounded-full"></div>
        </div>
      </div>

    </div>
  )
}

export default Row