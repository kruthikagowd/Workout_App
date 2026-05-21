import axios from "axios";
import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await axios.post(
      "http://127.0.0.1:5000/register",
      formData
    );

    alert(response.data.message);

    setFormData({
      name: "",
      email: "",
      password: "",
    });

  } catch (error) {

    console.log(error);

    alert("Registration Failed ❌");
  }
};
return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-4xl text-white font-bold text-center mb-8">
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-5 bg-gray-700 text-white outline-none"
          required
        />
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
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl font-bold text-lg transition duration-300"
        >
          Register
        </button>
      </form>
    </div>
    );
};

export default Register;