import React from "react";
import "./CSS/Hero.css";
import Header from "./Header";

const Hero = () => {
  return (
    <article className="hero">
      <Header />
      <div className="hero_wrapper">
        <div className="hero_text">
          <h1>World's Biggest University</h1>

          <p>
            Empowering minds, shaping the future Where knowledge meets
            opportunity Excellence in education, innovation, and
            <br />
            research A global hub for learning and leadership.
          </p>

          <button>Visit Us To Know More</button>
        </div>
      </div>
    </article>
  );
};

export default Hero;
