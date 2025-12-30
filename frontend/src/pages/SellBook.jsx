import React, { useState } from "react";
import BookHeader from "../components/BookHeader";
import axios from "axios";

const SellBook = () => {
  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
    message: "",
    address: "", // <-- new field
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [detecting, setDetecting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookDetails({ ...bookDetails, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // Detect location and reverse geocode using Google Maps API
  const handleDetectLocation = async () => {
  setDetecting(true);
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    setDetecting(false);
    return;
  }

  // ... (inside handleDetectLocation)

try {
  const position = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true, // Requesting the best accuracy
      timeout: 10000, // Increased timeout to 10 seconds to allow more time for a good fix
      maximumAge: 0 // Don't use a cached position
    });
  });

  const { latitude, longitude, accuracy } = position.coords; // Get accuracy too!
  console.log(`Detected Lat: ${latitude}, Lng: ${longitude}`);
  console.log(`Accuracy (meters): ${accuracy}`); // This is crucial for debugging

  // Check if accuracy is very poor
  if (accuracy > 500) { // If accuracy is worse than 500 meters
    alert(`Location detected, but accuracy is low (${Math.round(accuracy)} meters). It might be approximate. Please verify or manually enter.`);
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const response = await axios.get(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`
  );

  console.log("Google Geocoding API Response:", response.data); // Log the full response

  if (response.data.status === 'OK' && response.data.results.length > 0) {
    // You are currently taking the first result, which is usually the most specific.
    // Sometimes, a less specific result (e.g., locality) might be more helpful.
    const formattedAddress = response.data.results[0].formatted_address;
    
    // You could also try to find a 'locality' or 'sublocality' component if available
    let locality = '';
    for (const result of response.data.results) {
        if (result.types.includes('locality') || result.types.includes('sublocality_level_1')) {
            locality = result.formatted_address;
            break;
        }
    }

    setBookDetails(prev => ({
      ...prev,
      address: formattedAddress || locality || "Location detected, but address not specific." // Fallback
    }));
  } else {
    throw new Error('No geocoding results found or API error.');
  }
} catch (error) {
  console.error('Location detection error:', error);
  if (error.code === error.PERMISSION_DENIED) {
    alert('Location access denied. Please enable location services for this site in your browser settings.');
  } else if (error.code === error.TIMEOUT) {
    alert('Location detection timed out. Please try again or enter your address manually.');
  } else if (error.code === error.POSITION_UNAVAILABLE) {
    alert('Location information is unavailable. Please try again or enter your address manually.');
  } else {
    alert('Failed to detect location. Please enter your address manually. Error: ' + error.message);
  }
} finally {
  setDetecting(false);
}
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    for (const key in bookDetails) {
      formData.append(key, bookDetails[key]);
    }

    // Add seller id to the form data
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const userId = JSON.parse(user)._id;
        formData.append("seller", userId);
      } catch {}
    }

    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/books`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Book listed successfully!");
      setBookDetails({
        title: "",
        author: "",
        price: "",
        description: "",
        message: "",
        address: "",
      });
      setImageFile(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Failed to list the book.");
    }
  };

  return (
    <div className="bg-gray-100 w-screen flex flex-col min-h-screen">
      <BookHeader />
      <h2 className="text-4xl font-bold text-center mt-8 text-yellow-500">
        Sell Your Book
      </h2>

      <form
        className="bg-white p-6 rounded-xl shadow-lg w-full max-w-lg mx-auto mt-10"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        {["title", "author", "price", "description", "message"].map((field) => (
          <label className="block mb-3" key={field}>
            <span className="text-gray-700 font-semibold capitalize">
              {field.replace(/([A-Z])/g, " $1")}
            </span>
            {field === "description" || field === "message" ? (
              <textarea
                name={field}
                value={bookDetails[field]}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-yellow-300"
                rows={field === "description" ? 3 : 2}
                required
              ></textarea>
            ) : (
              <input
                type={field === "price" ? "number" : "text"}
                name={field}
                value={bookDetails[field]}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-yellow-300"
                required
              />
            )}
          </label>
        ))}

        {/* Address Field with Detect Location */}
        <label className="block mb-3">
          <span className="text-gray-700 font-semibold">Address</span>
          <div className="flex gap-2 mt-1">
            <input
              type="text"
              name="address"
              value={bookDetails.address}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-yellow-300"
              placeholder="Detect or enter your address"
              required
              readOnly={detecting}
            />
            <button
              type="button"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              onClick={handleDetectLocation}
              disabled={detecting}
            >
              {detecting ? "Detecting..." : "Detect Location"}
            </button>
          </div>
        </label>

        {/* Image Upload */}
        <label className="block mb-3">
          <span className="text-gray-700 font-semibold">Upload Image</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
            required
          />
        </label>

        {/* Preview */}
        {preview && (
          <div className="flex justify-center mt-4">
            <img
              src={preview}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-lg"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-yellow-500 text-white py-2 mt-4 rounded-lg font-bold hover:bg-yellow-600 transition"
        >
          List Book for Sale
        </button>
      </form>
    </div>
  );
};

export default SellBook;
