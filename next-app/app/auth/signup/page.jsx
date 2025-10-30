"use client"; // required for client-side interactivity

import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("/api/auth/signup", formData);
      console.log("Signup sucessful", response.data);
      setSubmitted(true);
    } catch (error) {
      console.error("Signup error:", error);
      setError(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    }
  };

  return (
    <div className="w-full p-24 bg-gray-100">
      {!submitted ? (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-center">Sign Up</h2>
          {error && <p className="text-red-600 text-center">{error}</p>}
          <input
            type="text"
            name="firstname"
            placeholder="First Name"
            value={formData.firstname}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            value={formData.lastname}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <div
            style={{
              width: "500px",
              margin: "auto",
            }}
            className="relative"
          >
            <input
              type={showPass ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 cursor-pointer"
            >
              {showPass ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>{" "}
          <button
            type="submit"
            className="bg-amber-900 text-white py-3 rounded-md hover:bg-amber-700 transition"
          >
            Sign Up
          </button>
          <p className="text-gray-700 text-center mt-4">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-blue-600 underline">
              Sign in,
            </Link>
            or go back to{" "}
            <Link href="/" className="text-blue-600 underline">
              Homepage
            </Link>
          </p>
        </form>
      ) : (
        <div className="text-center flex flex-col justify-center items-center h-full">
          <h2 className="text-2xl font-bold">Thank you!</h2>
          <p>Your account has been created successfully.</p>
          <Link
            href="/auth/signin"
            className="text-blue-600 underline font-bold"
          >
            Sign in
          </Link>
        </div>
      )}
    </div>
  );
}
