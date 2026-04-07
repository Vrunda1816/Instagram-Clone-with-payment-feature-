import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import NavbarComponent from "./components/NavbarComponent";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import UserProfile from "./components/UserProfile";
import UploadComponent from "./components/Post";
import RazorpayPayment from "./components/RazorpayPayment";
import LoginPage from "./components/LoginPage";
import "bootstrap/dist/js/bootstrap.bundle.min";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!localStorage.getItem("userProfile");
  });

  const [profileImage, setProfileImage] = useState("");

  // Fetch user profile data
  const fetchUserProfile = async (email) => {
    try {
      const response = await axios.get(`http://localhost:9999/users/${email}?name=${email}`);
      const data = response.data;
      if (data.profileImage) {
        const profileImgSrc = `data:image/jpeg;base64,${data.profileImage}`;
        setProfileImage(profileImgSrc);
        localStorage.setItem("userProfile", JSON.stringify({ email, profileImage: profileImgSrc }));
      }
    } catch (err) {
      console.error("Failed to fetch user profile:", err);
    }
  };

  // Handle user login
  const handleLogin = async (email, password) => {
    await fetchUserProfile(email);
    setIsLoggedIn(true);
  };

  // Handle user logout
  const handleLogout = () => {
    localStorage.removeItem("userProfile");
    setProfileImage("");
    setIsLoggedIn(false);
  };

  // Load profile image from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem("userProfile");
    if (storedData) {
      try {
        const userProfile = JSON.parse(storedData);
        setProfileImage(userProfile.profileImage || "");
      } catch (error) {
        console.error("Error parsing user profile:", error);
      }
    }
  }, [isLoggedIn]);

  return (
    <Router>
      {isLoggedIn ? (
        <>
          <NavbarComponent profileImage={profileImage} onLogout={handleLogout} />
          <div style={{ paddingTop: "60px" }}>
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/userprofile" element={<UserProfile />} />
              <Route path="/uploadcomponent" element={<UploadComponent />} />
              <Route path="/razorpaypayment" element={<RazorpayPayment />} />
              <Route path="*" element={<Navigate to="/home" />} />
            </Routes>
          </div>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
};

export default App;
