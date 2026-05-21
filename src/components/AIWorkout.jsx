import React, { useState, useEffect } from "react";

const AIWorkout = () => {

  // PROTECT PAGE
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {

      window.location.href = "/login";
    }

  }, []);

  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    goal: "Weight Loss",
  });

  const [workoutPlan, setWorkoutPlan] = useState("");
  const [bmi, setBMI] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateBMI = () => {

    const heightInMeters = formData.height / 100;

    if (heightInMeters > 0) {

      const bmiValue =
        formData.weight /
        (heightInMeters * heightInMeters);

      setBMI(bmiValue.toFixed(1));
    }
  };

  const generateWorkout = async () => {

    calculateBMI();

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/generate-workout",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ...formData,
            user: localStorage.getItem("user")
          }),
        }
      );

      const data = await response.json();

      setWorkoutPlan(data.workout);

    } catch (error) {

      console.log(error);

      setWorkoutPlan(
        "Backend connection failed ❌"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-900 text-white py-24 px-4">

      <div className="max-w-5xl mx-auto bg-gray-800 rounded-3xl shadow-2xl p-10">

        <h1 className="text-5xl font-bold text-center mb-4">
          AI Workout Generator
        </h1>

        <p className="text-center text-gray-300 mb-10 text-lg">
          Generate personalized workout plans
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter Age"
            className="w-full p-4 rounded-xl bg-gray-700 outline-none"
          />

          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter Weight (kg)"
            className="w-full p-4 rounded-xl bg-gray-700 outline-none"
          />

          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="Enter Height (cm)"
            className="w-full p-4 rounded-xl bg-gray-700 outline-none"
          />

          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-gray-700 outline-none"
          >
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>Fitness</option>
          </select>

        </div>

        <button
          onClick={generateWorkout}
          className="w-full bg-green-500 hover:bg-green-600 transition duration-300 py-4 rounded-2xl text-xl font-bold mt-10"
        >
          Generate Workout
        </button>

        {bmi && (

          <div className="mt-8 bg-blue-500/20 border border-blue-500 p-5 rounded-2xl text-center">

            <h2 className="text-2xl font-bold">
              Your BMI: {bmi}
            </h2>

          </div>
        )}

        {workoutPlan && (

          <div className="mt-10 bg-gray-700 p-8 rounded-3xl whitespace-pre-line leading-8 text-lg">

            <h2 className="text-3xl font-bold mb-6">
              Your Workout Plan
            </h2>

            {workoutPlan}

          </div>
        )}

      </div>
    </div>
  );
};

export default AIWorkout;