import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import {
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import toast, { Toaster } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  // Google Login
  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      await fetch(`${import.meta.env.VITE_API_BASE_URL}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      toast.success("Successfully signed in with Google");
      navigate("/home"); // 👈 redirect to Home
    } catch (err) {
      console.error(err);
      toast.error("Google sign-in failed. Please try again.");
    }
  };

  // Email Signup / Login
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success("Account created successfully");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success("Logged in successfully");
      }

      // clear inputs
      setEmail("");
      setPassword("");

      navigate("/home"); // 👈 redirect after email login
    } catch (err) {
      console.error(err.message);
      toast.error(err.message.replace("Firebase:", "").trim());
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl text-center w-96 animate-fade-in transform transition-all duration-500 hover:scale-105">
        <h2 className="text-2xl font-bold text-white mb-6">
          {isSignUp ? "Create Account" : "Sign In"}
        </h2>

        {/* Email + Password form */}
        <form onSubmit={handleEmailAuth} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-md focus:ring-2 focus:ring-purple-500 outline-none transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-md focus:ring-2 focus:ring-purple-500 outline-none transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-md shadow-md hover:opacity-90 transition-all duration-300"
          >
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-sm mt-3 text-gray-400">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-purple-400 hover:underline"
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>
        </p>

        <div className="my-6 flex items-center">
          <hr className="flex-1 border-gray-700" />
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <hr className="flex-1 border-gray-700" />
        </div>

        <button
          onClick={loginWithGoogle}
          className="w-full flex items-center justify-center gap-3 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-md shadow-md hover:opacity-90 transition-all duration-300"
        >
          <FcGoogle className="text-2xl bg-white rounded-full" />
          <span>Sign in with Google</span>
        </button>
      </div>
    </div>
  );
}

export default SignIn;
