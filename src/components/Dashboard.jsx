import React, { useEffect, useState } from "react";

const Dashboard = () => {

  const user = localStorage.getItem("user");

  const [workouts, setWorkouts] = useState([]);

  // PROTECT DASHBOARD + FETCH HISTORY
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {

      window.location.href = "/login";
    }

    // FETCH WORKOUT HISTORY
    fetch(
      `http://127.0.0.1:5000/workout-history/${user}`
    )
      .then((res) => res.json())
      .then((data) => {

        setWorkouts(data);
      })
      .catch((err) => {

        console.log(err);
      });

  }, [user]);

  return (

    <div className="min-h-screen bg-gray-900 text-white px-10 pt-24">

      {/* WELCOME SECTION */}
      <div className="mb-10">

        <h1 className="text-5xl font-bold">
          Welcome, {user} 👋
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Track your fitness journey and manage your workouts.
        </p>

      </div>

      {/* DASHBOARD CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-2xl font-bold mb-4">
            BMI Status
          </h2>

          <p className="text-gray-300">
            Your BMI details and health analysis will appear here.
          </p>

        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-2xl font-bold mb-4">
            Workout Plans
          </h2>

          <p className="text-gray-300">
            Your saved workout plans are stored below.
          </p>

        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-2xl font-bold mb-4">
            Fitness Progress
          </h2>

          <p className="text-gray-300">
            Progress tracking and analytics coming soon.
          </p>

        </div>

      </div>

      {/* GENERATE WORKOUT BUTTON */}
      <div className="mt-10">

        <button
          onClick={() => {

            window.location.href = "/ai-workout";
          }}
          className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-bold text-lg transition duration-300"
        >
          Generate AI Workout
        </button>

      </div>

      {/* WORKOUT HISTORY */}
      <div className="mt-16">

        <h2 className="text-4xl font-bold mb-8">
          Workout History
        </h2>

        <div className="grid gap-6">

          {workouts.length === 0 ? (

            <div className="bg-gray-800 p-6 rounded-2xl">
              No workout history found.
            </div>

          ) : (

            workouts.map((workout, index) => (

              <div
                key={index}
                className="bg-gray-800 p-6 rounded-2xl shadow-xl"
              >

                <h3 className="text-2xl font-bold mb-3">
                  Goal: {workout.goal}
                </h3>

                <p className="mb-3">
                  <span className="font-bold">
                    BMI:
                  </span>{" "}
                  {workout.bmi}
                </p>

                <div className="whitespace-pre-line text-gray-300 leading-7">

                  {workout.workout_plan}

                </div>

              </div>
            ))
          )}

        </div>

      </div>

      {/* LOGOUT BUTTON */}
      <button
        onClick={() => {

          localStorage.removeItem("token");
          localStorage.removeItem("user");

          window.location.href = "/login";
        }}
        className="mt-12 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl font-bold transition duration-300"
      >
        Logout
      </button>

    </div>
  );
};

export default Dashboard;