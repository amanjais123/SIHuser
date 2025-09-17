import React from "react";
import SignIn from "./components/SignIn";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import ComplaintForm from "./components/ComplaintForm";
import FeedbackForm from "./components/FeedbackForm";
import NoticeList from "./components/NoticeList";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect "/" to Home */}
        <Route path="/" element={<Navigate to="/home" />} />

        <Route path="/signin" element={<SignIn />} />
        <Route path="/home" element={<Home />} />
        <Route
          path="/complaint"
          element={
            <ProtectedRoute>
              <ComplaintForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/feedback"
          element={
            <ProtectedRoute>
              <FeedbackForm />
            </ProtectedRoute>
          }
        />
        <Route path="/notice" element={<NoticeList />} />
      </Routes>
    </Router>
  );
}

export default App;
