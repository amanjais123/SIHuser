import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiDownload } from "react-icons/fi";

// Import Navbar + JSON localities
import Navbar from "./Navbar";
import localitiesData from "../assets/gorakhpurLocalities.json";

const NoticeList = () => {
  const [notices, setNotices] = useState([]);
  const [error, setError] = useState("");
  const [selectedLocality, setSelectedLocality] = useState("");

  // Gorakhpur localities
  const gorakhpurLocalities = localitiesData.Gorakhpur;

  useEffect(() => {
    const locality = localStorage.getItem("selectedLocality");
    if (locality) {
      setSelectedLocality(locality);
    }
  }, []);

  useEffect(() => {
    if (!selectedLocality) {
      setError("Please select a locality from the Navbar.");
      return;
    }

    const fetchNotices = async () => {
      try {
        const response = await axios.get(
      `${import.meta.env.VITE_API_BASE_URL}/api/notices/${selectedLocality}`
        );
        setNotices(response.data.notices);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching notices");
      }
    };

    fetchNotices();
  }, [selectedLocality]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Navbar */}
      <Navbar
        selectedLocality={selectedLocality}
        setSelectedLocality={setSelectedLocality}
        gorakhpurLocalities={gorakhpurLocalities}
      />

      {/* Content */}
      <div className="flex-grow flex flex-col items-center py-12 text-gray-100">
        <h1 className="text-4xl font-bold text-yellow-400 mb-10 text-center">
          Notices for Your Locality
        </h1>

        <div className="bg-gray-800 p-10 rounded-3xl shadow-2xl w-full max-w-4xl">
          {error && (
            <p className="text-red-400 text-center font-semibold">{error}</p>
          )}

          {notices.length === 0 && !error && (
            <p className="text-gray-300 text-center">No notices available.</p>
          )}

          <ul className="space-y-6">
            {notices.map((notice) => (
              <li
                key={notice._id}
                className="flex items-center justify-between bg-gray-700 px-6 py-4 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <p className="font-semibold text-lg text-white">
                  {notice.title}
                </p>
                <a
                  href={notice.imageUrl}
                  download={notice.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-bold transition"
                >
                  <FiDownload className="text-xl" />
                  View / Download
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NoticeList;
