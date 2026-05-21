import React, { useState } from "react";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      // SUCCESS
      if (response.ok) {

        // SAVE TOKEN
        localStorage.setItem(
          "token",
          data.token
        );

        // SAVE USER NAME
        localStorage.setItem(
          "user",
          data.name
        );

        setMessage("Login Successful ✅");

        console.log("TOKEN:", data.token);

        // REDIRECT TO DASHBOARD
        window.location.href = "/dashboard";

      } else {

        setMessage(data.message);
      }

    } catch (error) {

      console.log(error);

      setMessage(
        "Backend connection failed ❌"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-900 flex justify-center items-center px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-4xl text-white font-bold text-center mb-8">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-5 bg-gray-700 text-white outline-none"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-5 bg-gray-700 text-white outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg transition duration-300"
        >
          Login
        </button>

        {message && (

          <p className="text-center text-white mt-5">
            {message}
          </p>
        )}

      </form>
    </div>
  );
};

export default Login;