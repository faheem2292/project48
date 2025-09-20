"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start p-8 text-center">
      {/* Text Section */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          A Fresh New Design
        </h1>
        <p className="text-gray-600 max-w-xl">
          This layout is different — simple text content at the top and a clean
          image displayed at the bottom.
        </p>
      </div>

      {/* Image Section */}
      <img
        src="qqq.webp"
        alt="Simple Design"
        width={420}
        height={280}
        className="rounded-lg shadow-md"
      />
    </div>
  );
};

export default Home;
