import React from "react";
import "../style/components/_navbar.scss";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/home"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Home
      </NavLink>

      <NavLink
        to="/landing"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Landing
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        About
      </NavLink>

      <NavLink
        to="/menu"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Menu
      </NavLink>

      <NavLink
        to="/team"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Team
      </NavLink>

      <NavLink
        to="/contact"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Contact
      </NavLink>
    </nav>
  );
}
