import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./components/home";
import { Login } from "./components/login";
import { Register } from "./components/register";
import { Funding } from "./components/funding";
import { Contact } from "./components/contact";
import { Careers } from "./components/careers";
import { About } from "./components/about";

export const Paths = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/login" Component={Login} />
        <Route path="/register" Component={Register} />
        <Route path="/contact-us" Component={Contact} />
        <Route path="/about-us" Component={About} />
        <Route path="/funding" Component={Funding} />
        <Route path="/careers" Component={Careers} />
      </Routes>
    </Router>
  );
};
