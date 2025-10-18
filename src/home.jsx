import React, { useEffect, useState } from "react";
import "./home.css"; // if you need global styles

function Home() {
  const [data, setData] = useState([]);

  async function fetchData() {
    const myData = await fetch("https://fakestoreapi.com/products");
    const result = await myData.json();
    setData(result);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Explore Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-60 object-contain mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
              {item.title}
            </h2>

            <div className="flex justify-between items-center mb-2">
              <p className="text-green-600 font-bold text-xl">${item.price}</p>
              <div className="flex items-center text-yellow-400 text-sm">
                ★★★★☆
              </div>
            </div>

            <p className="text-sm text-gray-600 line-clamp-3 mb-4">
              {item.description}
            </p>

            <button className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-center font-semibold transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
