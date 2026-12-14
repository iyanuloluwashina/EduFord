import React from "react";
import "./CSS/Global.css";
import building1 from "../assets/building1-png.webp";
import building2 from "../assets/building2-png.avif";
import building3 from "../assets/building3-png.jpg";

const Global = () => {
  return (
    <article className="imgcard">
      <article className="imgcard_wrapper">
        <div className="imgcard_text">
          <h1>Our Global Campus</h1>
          <p>Enroll for our various online courses Anywhere from the world</p>
        </div>

        <div className="imgbox_holder">
          <div className="imgbox_wrapper">
            <img src={building1} alt="London campus" />
            <div className="layer">
              <h3>LONDON</h3>
            </div>
          </div>

          <div className="imgbox_wrapper">
            <img src={building2} alt="New York campus" />
            <div className="layer">
              <h3>NEW YORK</h3>
            </div>
          </div>

          <div className="imgbox_wrapper">
            <img src={building3} alt="Washington campus" />
            <div className="layer">
              <h3>WASHINGTON</h3>
            </div>
          </div>
        </div>
      </article>
    </article>
  );
};

export default Global;
