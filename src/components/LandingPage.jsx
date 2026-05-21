import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover brightness-50"
      >
        <source src="/gym.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 px-4">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
          Achieve Your Fitness Goals
        </h1>

        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl">
          Get personalized AI-powered workout plans tailored to your body,
          fitness level, and goals.
        </p>

        <div className="flex gap-5 justify-center flex-wrap">
          <Link
            to="/ai-workout"
            className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl text-lg font-bold text-white transition duration-300"
          >
            Get Started
          </Link>

          <Link
            to="/about"
            className="bg-white hover:bg-gray-200 px-8 py-4 rounded-xl text-lg font-bold text-black transition duration-300"
          >
            Learn More
          </Link>
          </div>
      </div>
    </div>
  );
};

export default LandingPage;