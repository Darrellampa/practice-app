// import React, { useState } from 'react'

//   const [modal, setModal] = useState(false)
// const Try = () => {


//   const handleClick = () => {
//     setModal(true) // ✅ open modal
//   }

//   return (
//     <div className=' bg-amber-300 justify-center flex text-center pt-[20vh]'>
//       <button onClick={handleClick} className='bg-amber-400'>
//         hello
//       </button>

//       {modal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <h3 className="text-lg font-bold">Hello 👋</h3>
//             <p className="mt-2">This is your modal!</p>

//             <button
//               onClick={() => setModal(false)} // ✅ correct setter
//               className="bg-red-300 px-3 py-1 mt-4"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Try