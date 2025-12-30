import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bookImage from "../assets/book.jpg";
import { toast } from "react-hot-toast";
import { FcGoogle } from 'react-icons/fc';
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const loadGoogleScript = () => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = initializeGoogleSignIn;
      document.head.appendChild(script);
    };

    const initializeGoogleSignIn = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          callback: handleGoogleResponse
        });
      }
    };

    loadGoogleScript();
  }, []);

  const handleGoogleResponse = async (response) => {
    try {
      const res = await axios.post('http://localhost:4000/api/auth/google-signup', {
        credential: response.credential
      });
      
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        toast.success("Login successful!");
        navigate("/books");
      }
    } catch (error) {
      toast.error("Google login failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/api/auth/login', {
        email,
        password
      });

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('Login successful!');
        navigate('/books');
      }
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <div className="bg-white rounded-2xl flex flex-col md:flex-row max-w-4xl w-full p-6 md:p-10 items-center shadow-2xl border border-yellow-200">
        {/* Left Form Section */}
        <div className="w-full md:w-1/2 px-2 md:px-8">
          <h2 className="text-4xl font-bold text-yellow-600">Login</h2>
          <p className="text-sm mt-2 text-gray-600">Welcome back!</p>

          {/* Google Sign In Button */}
          <div id="googleSignInDiv" className="mt-6">
            <button
              onClick={() => window.google?.accounts.id.prompt()}
              className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 py-2.5 rounded-xl hover:bg-gray-50 transition duration-300"
            >
              <FcGoogle className="text-2xl" />
              <span className="text-gray-600 font-medium">Continue with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">or login with email</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Regular Login Form */}
          <form className="flex flex-col gap-4" onSubmit={handleLogin}>
            <input
              className="p-3 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              type="email"
              name="email"
              placeholder="Email"
              required
              aria-label="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              className="p-3 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              type="password"
              name="password"
              placeholder="Password"
              required
              aria-label="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button
              type="submit"
              className="bg-yellow-500 text-white py-2 rounded-xl hover:bg-yellow-600 transform hover:scale-105 transition duration-300"
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-600">Don't have an account?</p>
            <button
              onClick={() => navigate("/signup")}
              className="bg-yellow-500 text-white px-5 py-2 rounded-xl hover:bg-yellow-600 transform hover:scale-105 transition duration-300"
            >
              Register
            </button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="hidden md:block w-full md:w-1/2">
          <img
            src={bookImage}
            alt="Login Illustration"
            className="rounded-2xl w-full h-full object-cover max-h-[600px] shadow-lg"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Login;
