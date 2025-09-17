import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiLogIn, FiLogOut } from "react-icons/fi"; // Icons
import { auth } from "../firebase"; // only import auth
import { signOut } from "firebase/auth"; // import signOut from firebase/auth

const Navbar = ({ selectedLocality, setSelectedLocality, gorakhpurLocalities }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLocalityChange = (e) => {
    const value = e.target.value;
    setSelectedLocality(value);
    localStorage.setItem("selectedLocality", value);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate("/home"); // redirect to home
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const navItems = [
    { name: "Notice", path: "/notice" },
    { name: "Complaint", path: "/complaint" },
    { name: "Feedback", path: "/feedback" },
  ];

  return (
    <nav className="bg-black/40 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-lg">
      {/* ✅ Logo now links to homepage */}
      <Link to="/" className="flex items-center">
        <img
          src="/src/assets/gda_logo.png"
          alt="Logo"
          className="h-12 object-contain cursor-pointer"
        />
      </Link>

      <div className="flex items-center gap-6">
        {/* Locality dropdown */}
        <select
          value={selectedLocality}
          onChange={handleLocalityChange}
          className="bg-gray-800 text-white px-4 py-2 rounded-md focus:ring-2 focus:ring-white outline-none transition"
        >
          <option value="">Select Locality</option>
          {gorakhpurLocalities.map((loc, index) => (
            <option key={index} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        {/* Nav Links */}
        <ul className="flex gap-10 text-lg font-medium text-white">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`transition hover:text-purple-400 ${
                  location.pathname === item.path ? "text-white font-bold" : ""
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Sign In / Logout button */}
        {user ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-bold transition"
          >
            <FiLogOut className="text-xl" />
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/signin")}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-bold transition"
          >
            <FiLogIn className="text-xl" />
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
