import React from "react";

const Card = ({ title, price, image, description }) => {
  return (
    <div className="p-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-lg mb-4 transition-transform duration-300 hover:scale-105"
      />
      <h3 className="text-xl font-bold mb-2 text-yellow-600">{title}</h3>
      <p className="text-green-600 font-semibold mb-2">{price}</p>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Card;
