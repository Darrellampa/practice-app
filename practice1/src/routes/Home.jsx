import React from 'react';
import Bg from '../assets/3.jpg';

const Home = () => {
  return (
    <div className="relative min-h-screen w-screen">

      <img 
        src={Bg} 
        alt="Background" 
        className="absolute top-0 left-0 w-full h-full object-cover "
      />

      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-0"></div>

      <div className="relative z-10 flex flex-col">
   
        <div className="h-screen w-screen flex flex-col justify-center items-center ">
          <h1 className="text-4xl font-bold text-white">Welcome to My Site</h1>
         
          
        </div>

     
      </div>
    </div>
  );
};

export default Home;