import React, { useState, useRef, useEffect } from "react";
import { FaShoppingCart, FaUserCircle, FaSearch, FaSignOutAlt, FaUserEdit } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const BookHeader = ({ onCartClick, search, setSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuTimeout = useRef(null);
  const [profileImage, setProfileImage] = useState("");

  const isSelling = location.pathname === "/sell";

  const handleToggle = () => {
    const targetPath = isSelling ? "/books" : "/sell";
    navigate(targetPath);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setShowProfileMenu(false);
    navigate("/login");
  };

  const handleUpdateProfile = () => {
    setShowProfileMenu(false);
    navigate("/update-profile");
  };

  // Show menu on hover or click, hide only when mouse leaves both icon and menu
  const handleProfileEnter = () => {
    if (profileMenuTimeout.current) clearTimeout(profileMenuTimeout.current);
    setShowProfileMenu(true);
  };
  const handleProfileLeave = () => {
    profileMenuTimeout.current = setTimeout(() => setShowProfileMenu(false), 100);
  };
  const handleProfileClick = () => setShowProfileMenu((v) => !v);

  // Load profile image from localStorage
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const { image } = JSON.parse(user);
      setProfileImage(image || "");
    }
  }, []);

  return (
    <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
      {/* Logo */}
      <div className="flex flex-row pl-4">
        <img src={logo} className="h-10 w-10 mix-blend-multiply" />
        <h1 className="text-3xl font-bold text-yellow-500">MyBook</h1>
      </div>

      {/* Search Bar & Toggle */}
      <div className="flex items-center space-x-6 w-1/2">
        <div className="flex items-center bg-gray-200 rounded-full px-4 py-2 flex-grow">
          <FaSearch className="text-gray-600 mr-2" />
          <input
            type="text"
            placeholder="Search for books..."
            className="bg-transparent outline-none w-full"
            value={search || ""}
            onChange={(e) => setSearch && setSearch(e.target.value)}
          />
        </div>

        {/* Toggle */}
        <div className="flex items-center space-x-3">
          <span
            className={`text-lg font-semibold transition-all duration-300 ${
              !isSelling ? "text-green-600 font-bold" : "text-gray-400"
            }`}
          >
            Buy
          </span>

          <div
            className={`relative w-20 h-9 flex items-center rounded-full cursor-pointer transition-all duration-300 ease-in-out shadow-md ${
              isSelling ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-500 hover:bg-green-600"
            }`}
            onClick={handleToggle}
          >
            <span
              className={`absolute left-3 text-sm font-semibold text-white transition-all duration-300 ${
                isSelling ? "opacity-0" : "opacity-100"
              }`}
            >
              Buy
            </span>
            <span
              className={`absolute right-3 text-sm font-semibold text-white transition-all duration-300 ${
                isSelling ? "opacity-100" : "opacity-0"
              }`}
            >
              Sell
            </span>

            <div
              className={`absolute w-8 h-8 bg-white rounded-full shadow-lg transform transition-all duration-300 ease-in-out ${
                isSelling ? "translate-x-11" : "translate-x-1"
              }`}
              style={{ pointerEvents: "none" }}
            ></div>
          </div>

          <span
            className={`text-lg font-semibold transition-all duration-300 ${
              isSelling ? "text-yellow-600 font-bold" : "text-gray-400"
            }`}
          >
            Sell
          </span>
        </div>
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6">
        {/* Profile Dropdown */}
        <div
          className="relative"
          onMouseEnter={handleProfileEnter}
          onMouseLeave={handleProfileLeave}
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400 cursor-pointer"
              tabIndex={0}
              aria-label="Profile"
              onClick={handleProfileClick}
            />
          ) : (
            <FaUserCircle
              className="text-3xl text-gray-700 cursor-pointer"
              tabIndex={0}
              aria-label="Profile"
              onClick={handleProfileClick}
            />
          )}
          {showProfileMenu && (
            <div
              className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
              onMouseEnter={handleProfileEnter}
              onMouseLeave={handleProfileLeave}
            >
              <button
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="mr-2 text-red-500" />
                Logout
              </button>
              <button
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={handleUpdateProfile}
              >
                <FaUserEdit className="mr-2 text-blue-500" />
                Update Profile
              </button>
            </div>
          )}
        </div>
        <FaShoppingCart
          className="text-3xl text-gray-700 cursor-pointer"
          onClick={onCartClick}
        />
      </div>
    </header>
  );
};

export default BookHeader;
