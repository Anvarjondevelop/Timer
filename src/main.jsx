import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import HomeComponent from "./Home/home.jsx";
import TimerComponent from "./Timerss/timers.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <HomeComponent />
    <TimerComponent />
  </BrowserRouter>
);
