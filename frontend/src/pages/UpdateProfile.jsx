import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    image: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Load user data from localStorage
    const user = localStorage.getItem("user");
    if (user) {
      const { name, email, image } = JSON.parse(user);
      setFormData((prev) => ({
        ...prev,
        name: name || "",
        email: email || "",
        image: image || "",
      }));
      setPreview(image || "");
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Password confirmation check
    if (formData.password && formData.password !== formData.confirmPassword) {
      if (!window.__toastShown) {
        toast("Passwords do not match!", { icon: "❌" });
        window.__toastShown = true;
        setTimeout(() => { window.__toastShown = false; }, 1000);
      }
      return;
    }
    let imageUrl = formData.image;
    function saveProfile(imageUrl) {
      if (!window.__toastShown) {
        toast("Profile updated successfully!", { icon: "✅" });
        window.__toastShown = true;
        setTimeout(() => { window.__toastShown = false; }, 1000);
      }
      const updatedUser = {
        ...JSON.parse(localStorage.getItem("user") || "{}"),
        name: formData.name,
        email: formData.email,
        image: imageUrl,
      };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      navigate("/books");
    }
    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        imageUrl = reader.result;
        saveProfile(imageUrl);
      };
      reader.readAsDataURL(imageFile);
    } else {
      saveProfile(imageUrl);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-yellow-600">Update Profile</h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="flex flex-col items-center">
            <div className="mb-2">
              <img
                src={preview || "/default-profile.png"}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-yellow-50 file:text-yellow-700
                hover:file:bg-yellow-100"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              placeholder="Enter new password"
              autoComplete="new-password"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={6}
              placeholder="Confirm new password"
              autoComplete="new-password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
