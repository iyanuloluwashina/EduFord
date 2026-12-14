import React from "react";
import "./CSS/Meeting.css";

const Meeting = () => {
  return (
    <section className="meeting">
      <article className="meeting_wrapper">
        <div className="meeting_text">
          <h1>
            Enroll For Our Various Online Courses
            <br />
            Anywhere From the World
          </h1>

          <button className="meeting_btn">Enroll Now</button>
        </div>
      </article>
    </section>
  );
};

export default Meeting;
