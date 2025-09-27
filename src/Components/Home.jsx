import React from "react";
import kmitimg from "../Images/Km1.jpeg"

export default function Home() {
  return (
    <section
      id="home"
      className="relative h-screen bg-fixed bg-center bg-cover"
      style={{ backgroundImage: {kmitimg} }}
    >
      {/* Overlay for darker effect */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Welcome to <span className="text-blue-400">KMIT Solutions</span>
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-200 max-w-2xl">
          We provide IT solutions, web development, cloud services, and more to help your business grow.
        </p>
        <div className="mt-6 flex space-x-4">
          <a
            href="#about"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
