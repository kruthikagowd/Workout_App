import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-8">
          About Our Workout App
        </h1>

        <p className="text-xl text-gray-300 leading-9 mb-16">
          This AI-powered Workout App helps users generate personalized
          workout plans based on their fitness goals, age, height,
          and weight.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-3xl mb-4">🏋️ Fitness</h2>
            <p className="text-gray-300">
              Personalized workouts for all fitness levels.
            </p>
          </div>
           <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-3xl mb-4">🤖 AI Powered</h2>
            <p className="text-gray-300">
              Smart AI-generated workout recommendations.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-3xl mb-4">🔥 Motivation</h2>
            <p className="text-gray-300">
              Stay consistent and achieve your goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;