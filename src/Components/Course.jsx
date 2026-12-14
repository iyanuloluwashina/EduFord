import React from "react";
import "./CSS/Course.css";

const Course = () => {
  return (
    <article className="cardholder">
      <article className="cardholder_wrapper">
        <div className="cardholder_text">
          <h1>Courses we offer</h1>
          <p>Enroll for our various online courses Anywhere from the world.</p>
        </div>

        <div className="cardbox_holder">
          <div className="cardbox_wrapper">
            <h3>Intermediate</h3>
            <p>
              Photo booth fam kinfolk cold-pressed
              <br /> sriracha leggings jianbing microdosing
              <br />
              tousled waistcoat. Lorem ipsum dolor sit
              <br />
              amet consectetur adipisicing elit tousled
              <br /> waistcoatl.
            </p>
          </div>

          <div className="cardbox_wrapper">
            <h3>Degree</h3>
            <p>
              Photo booth fam kinfolk cold-pressed
              <br />
              sriracha leggings jianbing microdosing
              <br />
              tousled waistcoat. Lorem ipsum dolor sit
              <br />
              amet consectetur, adipisicing elit tousled
              <br />
              waistcoatl.
            </p>
          </div>

          <div className="cardbox_wrapper">
            <h3>Post Graduation</h3>
            <p>
              Photo booth fam kinfolk cold-pressed
              <br />
              sriracha leggings jianbing microdosing
              <br /> tousled waistcoatl Lorem ipsum dolor sit
              <br /> amet, consectetur adipisicing elit tousled
              <br />
              waistcoatl.
            </p>
          </div>
        </div>
      </article>
    </article>
  );
};

export default Course;
