import React from "react";
import "./CSS/Facility.css";
import library from "../assets/library.png";
import basketball from "../assets/basketball.png";
import cafeteria from "../assets/cafeteria.png";

const Facility = () => {
  return (
    <article className="card_holder">
      <article className="card_holder_wrapper">
        <div className="card_holder_text">
          <h1>Our Facilities</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        </div>

        <div className="card_box">
          <div className="card_box1">
            <img src={library} alt="" />
            <h3>World Class Library</h3>
            <footer>
              Swag shoivdigoitch literally meditation subway tile
              <br />
              tumblr cold-pressed
            </footer>
          </div>

          <div className="card_box1">
            <img src={basketball} alt="" />
            <h3>Largest Play Ground</h3>
            <footer>
              Swag shoivdigoitch literally meditation subway tile
              <br /> tumblr cold-pressed.
            </footer>
          </div>

          <div className="card_box1">
            <img src={cafeteria} alt="" />
            <h3>World Class Library</h3>
            <footer>
              Swag shoivdigoitch literally meditation subway tile
              <br />
              tumblr cold-pressed.
            </footer>
          </div>
        </div>
      </article>
    </article>
  );
};

export default Facility;
