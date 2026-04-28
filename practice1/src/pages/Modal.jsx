import React, { useState } from 'react';

const Array = () => {

  const [showModal, setShowModal] = useState(false);


  const handleClick = () =>{
    
    setShowModal(true); // 👉 open modal
  }



  return (
    <div className='pt-[20vh] text-center'>

      <button 
        onClick={() => handleClick('')}
        className='bg-amber-200 px-4 py-2 mt-3'
      >
        Click Me
      </button>

      {/* ✅ Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold">Hello 👋</h3>
            <p className="mt-2">This is your modal!</p>

            <button
              onClick={() => setShowModal(false)}
              className="bg-red-300 px-3 py-1 mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default Array;