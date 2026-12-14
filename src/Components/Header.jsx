import React from "react";
import "./CSS/Header.css";
import logo from "../assets/logo.png";
import { FaBars } from "react-icons/fa";

const Header = () => {
  return (
    <section className="Header_wrapper">
      <article className="Header_section">
        <article className="Header_left">
          <div className="Header_left_logo">
            <img src={logo} alt="" />
          </div>
        </article>
        <div className="Header_right">
          <nav>
            <ul>
              <li>HOME</li>
              <li>ABOUT</li>
              <li>COURSE</li>
              <li>BLOG</li>
              <li>CONTACT</li>
            </ul>
          </nav>
        </div>
        <button className="Mobile_menu">
          <FaBars />
        </button>
      </article>
    </section>
  );
};

export default Header;
