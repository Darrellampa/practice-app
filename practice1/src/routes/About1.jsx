import React from 'react';
import AboutImg from '../assets/2.jpg';

const About1 = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 
                    bg-gradient-to-br from-purple-900 via-indigo-900 to-black relative overflow-hidden">

      {/* Background overlay */}
      <div className="absolute inset-0 bg-cover opacity-20 z-0"></div>

      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full relative z-10 py-16">
        
        {/* Text */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-[65px] font-extrabold text-white drop-shadow-lg">
            About Us
          </h1>
          <p className="text-lg text-gray-300 max-w-md">
            We are passionate about creating amazing experiences. 
            Our mission is to combine creativity and technology to craft something extraordinary.
          </p>
          <button className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
            Learn More
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 relative group">
          <img 
            src={AboutImg} 
            alt="About" 
            className="w-full h-auto rounded-xl shadow-2xl border-4 border-indigo-500 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute -inset-1 rounded-xl border-2 border-white opacity-10 animate-pulse pointer-events-none"></div>
        </div>

      </div>

      {/* 🔽 New Bottom Section */}
      <div className="max-w-6xl w-full grid md:grid-cols-3 gap-8 text-center relative z-10 pb-16">
        
        {/* Card 1 */}
        <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-white mb-2">Our Vision</h2>
          <p className="text-gray-300 text-sm">
            To become a leader in digital innovation by delivering impactful and meaningful solutions.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-white mb-2">Our Mission</h2>
          <p className="text-gray-300 text-sm">
            We aim to empower businesses through cutting-edge technology and creative design.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-white mb-2">Our Values</h2>
          <p className="text-gray-300 text-sm">
            Innovation, integrity, and excellence drive everything we do.
          </p>
        </div>

      </div>

    </div>
  );
};

export default About1;