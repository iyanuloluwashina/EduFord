import React from "react";
import "./CSS/Student.css";
import Cristline from "../assets/Cristline.jpg";
import David from "../assets/David.jpg";
import { FaStar } from "react-icons/fa";

const Student = () => {
  return (
    <article className="student">
      <article className="student_wrapper">
        <div className="student_text">
          <h1>What Our Students Says</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        </div>

        <div className="student_card_holder">
          <article className="student_card1">
            <div className="student_profile">
              <span>
                <img src={Cristline} alt="Student" />
              </span>

              <span>
                <h3>Cristline Berkley</h3>
                <p>UI DEVELOPER</p>
              </span>
            </div>

            <p className="student_review">
              Synth chartreuse iPhone lomo cray raw denim brunch everyday carry
              neutra before they sold out fixie 90's microdosing. Tacos
              pinterest fanny pack venmo, post-ironic heirloom try-hard pabst
              authentic iceland.
            </p>

            <div className="student_stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar className="gray_star" />
            </div>
          </article>

          <article className="student_card2">
            <div className="student_profile">
              <span>
                <img src={David} alt="Student" />
              </span>

              <span>
                <h3>David Ryer</h3>
                <p>DESIGNER</p>
              </span>
            </div>

            <p className="student_review">
              Synth chartreuse iPhone lomo cray raw denim brunch everyday carry
              neutra before they sold out fixie 90's microdosing. Tacos
              pinterest fanny pack venmo, post-ironic heirloom try-hard pabst
              authentic iceland.
            </p>

            <div className="student_stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar className="gray_star" />
            </div>
          </article>
        </div>
      </article>
    </article>
  );
};

export default Student;
