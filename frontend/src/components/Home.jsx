import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import image1 from "../assets/gda.jpg";
import image2 from "../assets/float.jpg";
import image3 from "../assets/lake.jpg";

// JSON localities
import localitiesData from "../assets/gorakhpurLocalities.json";

// Components
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"; // <-- Import your Footer

function Home() {
  const [selectedLocality, setSelectedLocality] = useState("");

  const gorakhpurLocalities = localitiesData.Gorakhpur;

  useEffect(() => {
    const savedLocality = localStorage.getItem("selectedLocality");
    if (savedLocality) {
      setSelectedLocality(savedLocality);
    }
  }, []);

  const events = [
    {
      title: "Swachhta Drive",
      date: "18 Sept 2025",
      description: "Neighborhood cleaning drive and awareness program.",
    },
    {
      title: "Tree Plantation",
      date: "25 Sept 2025",
      description: "Planting 500 trees in public parks across Gorakhpur.",
    },
    {
      title: "Plastic Awareness Campaign",
      date: "30 Sept 2025",
      description: "Educational events to reduce plastic usage.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      {/* Navbar */}
      <Navbar
        selectedLocality={selectedLocality}
        setSelectedLocality={setSelectedLocality}
        gorakhpurLocalities={gorakhpurLocalities}
      />

      {/* Marquee */}
      <div className="overflow-hidden whitespace-nowrap bg-black py-2">
        <p className="inline-block text-xl font-semibold text-green-400 animate-marquee">
          Clean Gorakhpur, Green Gorakhpur &nbsp; Clean Gorakhpur, Green Gorakhpur &nbsp; 
          Clean Gorakhpur, Green Gorakhpur &nbsp; Clean Gorakhpur, Green Gorakhpur
        </p>
      </div>

      {/* Carousel */}
      <div className="w-full">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop={true}
          speed={1000}
          className="w-full h-[50vh]"
        >
          {[image1, image2, image3].map((img, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={img}
                alt={`Banner ${idx + 1}`}
                className="w-full h-[60vh] object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Welcome Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-extrabold text-green-400 mb-4">
          Welcome to Gorakhpur Waste Management Authority
        </h1>
        <p className="text-gray-200 text-lg leading-relaxed">
          The Gorakhpur Waste Management Authority is committed to keeping our city clean and green.
          We organize regular Swachhta drives, tree plantation events, and public awareness campaigns
          to ensure a sustainable and healthy environment for all residents.
        </p>
        {selectedLocality && (
          <p className="mt-2 text-yellow-400 font-semibold">
            Selected Locality: {selectedLocality}
          </p>
        )}
      </div>

      {/* Events Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-green-300 mb-6">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition-all"
            >
              <h3 className="text-xl font-bold text-green-400 mb-2">{event.title}</h3>
              <p className="text-gray-300 mb-2">{event.date}</p>
              <p className="text-gray-400">{event.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer /> {/* <-- Add Footer here */}

      {/* Tailwind animations */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            display: inline-block;
            min-width: 100%;
            animation: marquee 15s linear infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Home;
