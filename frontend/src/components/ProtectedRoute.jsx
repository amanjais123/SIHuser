// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { auth } from "../firebase";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const user = auth.currentUser;

  if (!user && (location.pathname === "/complaint" || location.pathname === "/feedback")) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
