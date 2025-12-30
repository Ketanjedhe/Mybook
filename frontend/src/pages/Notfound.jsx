import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-yellow-400">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-4">
        Page Not Found
      </h2>
      <p className="text-gray-500 mt-2 max-w-md">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-6 bg-yellow-400 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-yellow-500 transition duration-300"
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
