"use client"; // required for client-side interactivity

import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function Signin() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("/api/auth/signin", formData);

      console.log("Signin Successful:", response.data);
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }
      router.push("/dashboard");
      setSubmitted(true);
    } catch (error) {
      console.error("Signup error:", error);
      setError(
        error.response?.data?.message || "Signin failed. Please try again."
      );
    }
  };

  return (
    <div className="w-[700px] p-8 bg-gray-100 flex flex-col justify-center ">
      {!submitted ? (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-center">Sign In</h2>
          {error && <p className="text-red-600 text-center">{error}</p>}
          <input
            style={{
              width: "500px",
              margin: "auto",
            }}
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
            className="bg-amber-900 text-white py-3 rounded-md hover:bg-amber-700 transition w-[500px] m-auto"
          >
            Sign In
          </button>
          <p className="text-gray-700 text-center mt-4">
            Don't have an account?{" "}
            <Link href="/auth/signup" className="text-blue-600 underline">
              Sign up
            </Link>
          </p>
        </form>
      ) : (
        <div className="text-center flex flex-col justify-center items-center h-full">
          <h2 className="text-2xl font-bold text-green-800">
            Login Successful!
          </h2>
          <p className="text-green-700 mt-2">
            You have successfully signed in.
          </p>
        </div>
      )}
    </div>
  );
}
